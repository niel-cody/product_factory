---
id: PRD-001
type: prd
title: "Private reminders"
status: draft
station: prd
owner: Leila Okoro
links: [IDEA-001, DEC-001, RES-001]
sources: [signals/2027-02-02-front-desk-interviews.md, signals/2027-02-04-support-thread.md, signals/2027-02-01-appointments-by-reminder.csv, https://www.oaic.gov.au/privacy/your-privacy-rights/health-information/what-is-a-health-service-provider, https://www.tga.gov.au/resources/guidance/understanding-how-we-regulate-software-based-medical-devices, https://www.oaic.gov.au/privacy/privacy-legislation/state-and-territory-privacy-legislation, https://www.acma.gov.au/avoid-sending-spam]
evidence: 0.76
updated: 2027-02-16
graded: pass
light: green
---

# Private reminders

**In one line:** CareCall sends reminders that show only a day and a time, so patients keep them on and miss fewer visits.

## What this PRD decides

It settles the words, the yes, the stop and what is kept. Jun Park, engineer, decides how it is built. The clinic's lawyer decides what the law allows, through Tom Brandt, the clinic's practice manager. Tom also tests the release. Dr Esther Vale, the lead doctor, can say no to anything that touches care.

- Leila Okoro answered: "Yes to that frame. One wording, no choices, and the desk asks." [E: Leila Okoro, 2027-02-11]
- On the shared number, Leila Okoro answered: "I accept that. It tells less than today's text, and we say so at the desk." [E: Leila Okoro, 2027-02-16]

## Problem

Today's text names the visit type, the clinician and the clinic. [E: signals/2027-02-02-front-desk-interviews.md] On a phone other people see, that can tell someone about a patient's health. [I] So people turn reminders off: 34 in six months, 19 of them because someone else sees their phone. [E: signals/2027-02-04-support-thread.md]

With reminders off, 20.0% of due appointments were missed (64 of 320), against 7.0% with them on (73 of 1,040). [E: signals/2027-02-01-appointments-by-reminder.csv]

## Why

**A reminder that gives nothing away is one people can afford to keep.**

Patients can have a text that names the visit, or no text at all. [E: signals/2027-02-02-front-desk-interviews.md] Two people have complained since December about who saw theirs. [E: signals/2027-02-04-support-thread.md]

- Most of those who gave a reason named privacy: 19 of 25. [E: signals/2027-02-04-support-thread.md]
- A patient who left would come back "if it was just the day and the time". [E: signals/2027-02-02-front-desk-interviews.md]
- If half the appointments now without a reminder gained one, and were missed at the lower rate, the total would fall from 10.1% to 8.5%. [I] 73 + (160 at 7.0%) + (160 at 20.0%) = 116 of 1,360.

| Stage | Belief | Evidence to date | Test | Kill signal |
|---|---|---|---|---|
| Problem | Privacy is why people stop | 19 of 34 [E: signals/2027-02-04-support-thread.md] | The same tally at the desk, four weeks | Fewer than one in three name it |
| Value | People say yes to private words | One patient of four said so [E: signals/2027-02-02-front-desk-interviews.md] | The desk shows the words to ten people whose reminders are off, before the build and after the lawyer answers Q2 | Fewer than five say yes |
| Build | One template and one number cover it | Jun Park answered: "The words sit in one template. Changing them is a day." [E: Jun Park, 2027-02-10] On the whole release, Jun Park answered: "Ten days for all of it: words, number, replies, calls, desk screen and count." [E: Jun Park, 2027-02-16] | A test send to staff phones | A phone shows a sender name |
| Launch | A bare text is trusted | One patient feared a scam [E: signals/2027-02-02-front-desk-interviews.md] | The desk notes who asks if the text was from them, for two weeks | More than one in ten reminders |
| Outcome | Missed visits fall to 8.5% | [A] | `metrics-review` on 2027-06-14 | Above 9.5% |

A kill at Problem or Value stops the work. At Build or Launch we change the words and test again. At Outcome the verdict is re-run.

**Trade-off.** Patients who like the fuller text lose it (Patient 4). **Confidence** in the headline: medium (0.5). Five or more yeses out of ten at the Value test would raise it.

## Users

- **PER-001**, the patient whose phone is not private. This release is for them.
- **PER-002**, the receptionist who chases the gaps (proto-persona: one person carries most of it). They ask the question.
- **Also touched:** whoever else picks up the phone. Test persona PER-003 plays them.

## Goals and success metrics

| Metric | Kind | Baseline | Target | Source | Read by |
|---|---|---|---|---|---|
| Missed share of all due appointments | headline | 10.1%, 137 of 1,360 [E: signals/2027-02-01-appointments-by-reminder.csv] | 8.5% or lower, first eight weeks | weekly count (Rule 16) | `metrics-review`, 2027-06-14 |
| Due appointments with reminders off or stopped | supporting | 23.5%, 320 of 1,360 [E: signals/2027-02-01-appointments-by-reminder.csv] | 11.8% or lower | weekly count (Rule 16) | Leila Okoro, 2027-06-14 |
| Complaints that a reminder told someone something | guardrail | 2 since December [E: signals/2027-02-04-support-thread.md] | 0 | support thread | Tom Brandt, weekly |
| Patients who did not send their STOP | safety guardrail | baseline unknown, measured by 2027-06-14 through Rule 17 | open: Q3 | weekly count (Rule 17) | Dr Esther Vale, weekly |

"Due" and "missed" are in the glossary. Offering easier cancelling would lower the missed share without anyone more being seen, so this release adds none. [I]

## Scope

Release 1, one clinic: every reminder in private words, and a yes the patient gives after seeing them.

- A patient gets a reminder that shows a day and a time.
- A receptionist shows the exact text and number, then records a yes or a no.
- Anyone holding the phone can stop the texts, reply or ring, and the answer names nobody.

## Non-scope

- Confirming or cancelling by reply. Whoever holds the phone could cancel someone's care.
- A choice of wordings. Turned down in DEC-001.
- Carers who get someone else's reminder: a later PRD (Q4).
- Offering freed slots: held as an idea.
- Clinics other than this one.

## Rules

1. Every reminder reads "Reminder: Tue 9 Mar, 10:20 am. Questions? Ask the place you booked with. Reply STOP to end these." Only the day and time change.
2. Reminders come from one fixed number, shown as a number and never as a name.
3. A reminder goes at 10:00 am clinic time, the day before a due appointment, if the patient has a mobile number and reminders are on.
4. An appointment booked after its reminder time gets no reminder.
5. An appointment cancelled before its reminder time gets no reminder.
6. Patients whose reminders are on when this release starts stay on, and get the private words from then. (D1) open: Q1
7. Reminders are turned on only after a receptionist shows the patient the exact text, the number and the screen words below, and the patient says yes. (D4)
8. After a no, reminders stay off and the booking does not change.
9. The record keeps the answer (yes, no or STOP) and its date, never a reason. It is deleted with the patient's record.
10. A reply of STOP, in any mix of capitals and with spaces around it, turns reminders off at once. The answer is "Done. No more reminders."
11. STOP covers every patient record with that mobile number. (D2)
12. Any other reply gets "This number cannot read replies. Ask the place you booked with." The reply is not kept.
13. After a STOP, the desk sees "Stopped by text on 3 Mar. Ask in person only."
14. When a stopped patient is next at the desk, the receptionist asks, out of others' hearing, "Did you send the STOP? We count the answer without your name." A no adds one to that week's count. Nothing about who sent it goes on the record. (D5)
15. A changed mobile number turns reminders off until Rule 7 is met again. (D3)
16. Each week the clinic gets a count of due and missed appointments, split by reminders on, off, and stopped by text. It holds no names.
17. The weekly count also shows how many patients said they did not send their STOP, as a total only.
18. Anyone who rings the number hears "This number cannot take calls. Ask the place you booked with." The call is not recorded. (D6)

### Screen words before a yes

The receptionist's screen reads: "This is the whole text, and the number it comes from. Other patients here get texts from the same number, so they may know it. Shall we send you these? We keep your answer and today's date for as long as we keep your record."

### Who may change it

| Setting or action | Can change it | Can view, not change | Shown to anyone else |
|---|---|---|---|
| Reminders on | receptionist, with the patient there | practice manager | "Only the front desk can turn this on, with the patient there." |
| Reminders off | receptionist, or anyone who replies STOP | practice manager | "Only the front desk can change this." |
| The words and the number | nobody in this release | receptionist, practice manager | nothing to refuse |
| Counting a STOP the patient did not send | receptionist, with the patient there | practice manager and lead doctor: the total only | "Only the front desk can count this." |

## Risks

This touches health data and consent. The risks are in [RISK-001](RISK-001-private-reminders.md).

Four rules from the health and care starter bear on it, checked on 2026-12-23 without opening the pages. **Check all four with a lawyer.**

- The Australian Privacy Act covers a health service holding health information, even a small firm. [E: https://www.oaic.gov.au/privacy/your-privacy-rights/health-information/what-is-a-health-service-provider]
- Software that is a medical device must be in the national register before supply, unless excluded or exempt. [E: https://www.tga.gov.au/resources/guidance/understanding-how-we-regulate-software-based-medical-devices] We expect a reminder to fall outside this. [A]
- Private health services in Victoria keep the state's health records law as well as the Privacy Act. [E: https://www.oaic.gov.au/privacy/privacy-legislation/state-and-territory-privacy-legislation] Tom Brandt answered: "We are a private clinic in Victoria." [E: Tom Brandt, 2027-02-16]
- Under the Spam Act, a purely factual reminder is not treated as spam. One that also promotes needs consent and a way to stop. [E: https://www.acma.gov.au/avoid-sending-spam] Rule 1's words promote nothing, so we expect them to count as factual. [I]

## Dependencies

- The lawyer's answer to Q2, before the Value test, and to Q1, before launch.
- The count in Rule 14 can run high or low: a "no" at two visits counts twice, and a patient who never comes back is never asked.
- A fixed number that can take replies and calls: Jun Park.
- The release goes live as one. STOP, other replies and calls (Rules 10 to 12 and 18) work before the first private reminder reaches a patient. (D7)
- Eight full weeks of counts by 2027-06-14. The baseline weeks span the holidays, and we take them as like the weeks after launch. [A]
- The appointment export, which already holds due and missed.

## Open questions

| # | Question | Blocks | Owner | Needed by | Confidence |
|---|---|---|---|---|---|
| Q1 | Is a reminder that is already on enough of a yes to carry over? | Launch, Rule 6 | Tom Brandt, with the clinic's lawyer | 2027-02-26 | medium (0.5): private words tell less than the texts these patients accept today |
| Q2 | Do Rule 1's words count as purely factual, and what does Victoria's health records law ask of what we keep? | The Value test, launch | Tom Brandt, with the clinic's lawyer | 2027-02-26 | medium (0.6): the starter's rows point the right way, but no lawyer has read the words |
| Q3 | How many patients stopped by someone else is too many, and what happens for a visit that must not be missed? | The safety guardrail, launch | Dr Esther Vale | 2027-02-26 | medium (0.5): the desk asks in person, which may be too late |
| Q4 | Who says yes for a patient with a carer? | A later PRD | Leila Okoro | 2027-04-30 | medium (0.5): no signal yet |

## Decisions

- **PRD-001 D1 · Reminders already on stay on, in private words.** Leila Okoro, 2027-02-12, session 1, G1. Held.
- **PRD-001 D2 · STOP covers every patient on that number.** Leila Okoro, 2027-02-12, session 1, G2. Held.
- **PRD-001 D3 · A changed number needs a fresh yes.** Leila Okoro, 2027-02-12, session 1, G3. Held.
- **PRD-001 D4 · Other patients may know the number; the desk says so, and the rest of the risk is accepted.** Leila Okoro, 2027-02-16, after the grade. Held.
- **PRD-001 D5 · Who sent a STOP is counted, never kept on the record.** Leila Okoro, 2027-02-16, after the grade. Held.
- **PRD-001 D6 · A call to the number gets one message that names nobody.** Leila Okoro, 2027-02-16, after the grade. Held.
- **PRD-001 D7 · No private reminder goes out until STOP works.** Leila Okoro, 2027-02-16, after the grade. Held.
- **PRD-001 D8 · The lawyer reads the words before any patient sees them, the Value test included.** Leila Okoro, 2027-02-16, after the grade. Held.

## Change log

- 2027-02-16 · Dependencies: Q2 comes before the Value test, and Rule 14's count can run high or low.
- 2027-02-16 · Rule 7 and the screen words: the patient is told others may know the number (D4).
- 2027-02-16 · Rules 14 and 17, the safety measure and a new permission row: who sent a STOP is counted, not kept (D5).
- 2027-02-16 · Rule 18 added: calls to the number (D6).
- 2027-02-16 · Dependencies: the release goes live as one (D7). Q2 now holds up the Value test (D8).
- 2027-02-16 · Q2 narrowed by the starter's new Victoria and Spam Act rows. Build row: Jun Park's figure for the whole release.
- 2027-02-12 · Q3 widened to visits that must not be missed. Grill session 1, G4.
- 2027-02-12 · Rule 15 added: a changed number needs a fresh yes (D3). Grill session 1, G3.
- 2027-02-12 · Rule 11 changed from one patient to every patient on the number (D2). Grill session 1, G2.
- 2027-02-12 · Rule 6 added: reminders already on stay on (D1). Q1 added. Grill session 1, G1.

## Related

[IDEA-001](../ideas/IDEA-001-private-reminders.md) · [DEC-001](../decisions/DEC-001-private-reminders-verdict.md) · [RES-001](../research/RES-001-why-reminders-get-turned-off.md) · [grill record](PRD-001-grill.md) · [RISK-001](RISK-001-private-reminders.md)

---
id: RISK-001
type: risk
title: "Private reminders risk register"
status: draft
station: prd
owner: Leila Okoro
links: [PRD-001]
sources: [prds/PRD-001-private-reminders.md, signals/2027-02-02-front-desk-interviews.md]
evidence: 0.27
updated: 2027-02-16
graded: pass
light: amber
---

# Private reminders risk register

Baseline: PRD-001, release 1, draft, updated 2027-02-16. Today every reminder shows the visit type, and the desk can only turn it off.
Overall: 11 risks, 3 high impact with no control, 1 accepted (R9). Waiting: R1 and R2 for Tom Brandt, R3 for Dr Esther Vale.
Trade-off: the controls cost most in time, about two weeks for the lawyer, and in a longer question at the desk.
Confidence: medium (0.5); the lawyer's answers to Q1 and Q2 would change it.
Check date: 2027-06-14, the PRD's first check.
Lenses with nothing to say: money (no money moves in this release).

## Register

| R | What could happen | Likelihood | Impact | Control | Owner | Date or trigger | Source |
|---|---|---|---|---|---|---|---|
| R1 | The lawyer finds that the words are more than a factual reminder under the Spam Act, or that Victoria's health records law asks more of what is kept (Rules 1, 9) | Medium | High | No control. Proposed: the clinic's lawyer answers Q2 before any patient sees the words; costs a legal fee and about two weeks | Tom Brandt | 2027-02-26 | [I] |
| R2 | A tick made before this release turns out not to be a yes, so patients who stay on are texted without one (Rule 6) | Medium | High | No control. Proposed: the lawyer answers Q1; if the answer is no, the desk asks each patient first; costs one question a visit | Tom Brandt | 2027-02-26 | [I] |
| R3 | The person holding a shared phone sends STOP, and the patient misses a visit that mattered (Rules 10, 13) | Medium | High | No control before the visit: the desk only asks in person. Proposed: Dr Vale names the visits the clinic checks by hand (Q3); costs staff time each week | Dr Esther Vale | 2027-02-26 | [I] |
| R4 | The holder asks who sent it and the answer points to the clinic (Rule 12) | High | High | Planned: one fixed answer that names nobody (Rule 12) | Jun Park | Before launch | [E: prds/PRD-001-private-reminders.md] |
| R5 | A patient's old number belongs to someone else, who gets the day and time of a visit (Rules 3, 15) | Medium | High | Planned: a changed number turns reminders off (Rule 15). It cannot catch a change nobody reports | Tom Brandt | First wrong-number reply | [I] |
| R6 | A reminder still shows the clinic, because a phone shows the name the patient saved for the number (Rule 2) | Medium | High | Planned: the desk shows the number before the yes (Rule 7), so the patient knows not to save it under the clinic's name | Leila Okoro | Test send to staff phones | [I] |
| R7 | On a busy Monday the receptionist ticks yes without showing the text (Rule 7) | Medium | High | Planned: the text and number sit on the same screen as the yes. The screen cannot prove it was shown | Tom Brandt | Weekly, by asking three patients | [E: signals/2027-02-02-front-desk-interviews.md] |
| R9 | Someone sharing the phone is also a patient, knows the fixed number, and so learns the clinic, the day and the time (Rules 2, 7) | Medium | High | Accepted risk: Leila Okoro, 2027-02-16. The desk warns each patient before a yes (Rule 7). Patients already on are not warned. A number for each patient would remove it; nobody has priced that | Leila Okoro | First complaint, or 2027-06-14 | [I] |
| R10 | Someone rings the number and the greeting names the clinic or CareCall (Rule 18) | Medium | High | Planned: one message that names nobody (Rule 18) | Jun Park | Before launch | [I] |
| R11 | Private reminders say "Reply STOP" before anything acts on it, so a patient cannot get out (Rules 1, 10) | Medium | High | Planned: the release goes live as one (D7) | Leila Okoro | Before launch | [I] |
| R8 | Patients take the bare text for a scam and ignore it (Rule 1) | Medium | Medium | Planned: the desk shows it first (Rule 7). Patients already on have not been shown it | Leila Okoro | Two weeks after launch | [E: signals/2027-02-02-front-desk-interviews.md] |

## Change log

- 2027-02-16: R9 to R11 added after the grade. R1 narrowed to the two rules the starter now names.
- 2027-02-12: first version, after the grill.

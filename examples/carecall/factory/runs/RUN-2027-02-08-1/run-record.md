---
id: RUN-2027-02-08-1
type: run
title: IDEA-001 from set-up to stories
status: draft
station: none
owner: Leila Okoro
links: [IDEA-001, RES-001, DEC-001, PRD-001, PRD-001-grill, RISK-001, STORY-001, STORY-002, STORY-003]
sources: [signals/2027-02-01-appointments-by-reminder.csv, signals/2027-02-02-front-desk-interviews.md, signals/2027-02-04-support-thread.md]
updated: 2027-02-16
graded: none
light: green
---

# IDEA-001 from set-up to stories

One record for the whole mini run. Every person and answer is invented. The doer wrote the council seats and the lens returns, one at a time, from the evidence.

## Set-up interview, 8 February 2027

| # | Question | Recommended | Answer, in Leila Okoro's words | State |
|---|---|---|---|---|
| 1 | Who is setting this up? | Designer, from how they asked | "Designer. I work with the clinic's practice manager, Tom Brandt." | resolved |
| 3 | What is it, in one sentence? | none: ask | "CareCall texts patients of small clinics the day before a visit." | resolved |
| 5 | What stage is it at? | Early | "It is live at one clinic, and I am its only designer." | resolved |
| 7 | Which industry? | health-and-care | "Yes." | resolved |
| 8 | Does it touch health or personal data? | Yes: both | "Yes, and that is what worries me." | resolved |
| 11 | What is the one goal, and its number? | Missed share, 10.1% today | "Fewer missed visits, without telling anyone else a patient's business." | resolved |
| 13 | What will you not do? | Give health advice | "Right. And no texting family." | resolved |
| 15 | Who approves, and who can say no on care? | You approve; name a clinician | "Me. Dr Esther Vale, the lead doctor, can say no. Tom tests. Jun Park builds." | resolved |
| 18 | Which stations would you never use here? | Model, prototype and design review off | "Off for now. I will draw the one screen myself." | resolved |
| 19 | Anything that must always stop? | New words to patients | "Yes, until the lawyer has read them." | resolved |

Glossary answers: "The export leaves out anything cancelled before the day." "Missed means they did not turn up." "One text, the day before, at 10 in the morning."
Defaulted: files for every adapter; teach off; level 1.
Contradictions: none.

**The set-up call.** Baseline: no runs, level 1. Trade-off: with no prototype, nobody clicks the desk question before the build. Confidence: medium (0.6); a second screen would change it. Check date: 2027-03-10.

## Persona tests, 8 February 2027

| Question | PER-001 | PER-002 | Same |
|---|---|---|---|
| Last time it went wrong | The text lit up in someone else's hand | Rang, and someone else answered | different |
| The squeeze | Hides the phone first | The door first, the ring-round slips | different |
| The switch | One text seen | A slower step | different |
| The yes | Nobody: they decide alone | The practice manager | different |
| The good week | Nobody asked about a visit | Few gaps in the list | different |

The writer made these marks, so the test is not independent.
Realism: "Would you say yes to a text with only a day and a time?" asked of PER-001, PER-002 and the holder of the shared phone. Leila Okoro marked all three "sounds right".
Safety scan: searched the persona files for names, numbers, employers, places and conditions. None found.

## Triage, 8 February 2027

| Signal | Problem | Persona | Closest idea | Action |
|---|---|---|---|---|
| Appointment export, reminders off | More visits missed with reminders off | PER-001 | none | create IDEA-001 |
| Interviews, Patients 1 to 3 | Others see the text | PER-001 | IDEA-001 | attach |
| Interviews, Patient 4 | A bare text looks like a scam | outside the panel | IDEA-001 | attach, as evidence against |
| Interviews, receptionist | Can only offer on or off | PER-002 | IDEA-001 | attach |
| Interviews, practice manager | Empty slots are not refilled | none | none | held |
| Support thread | Two complaints; 19 of 34 stopped for privacy | PER-001 | IDEA-001 | attach |

Counts: 6 rows, 1 created, 4 attached, 1 held, 0 ignored.
Candidates shown: private words; offer freed slots; ask why people stop. Leila Okoro picked: "Private words. I did not know that was why they stopped."

## Research lenses, 9 February 2027

- **User.** People want the reminder and not the detail. Only this lens saw that checking by phone is hidden too.
- **Evidence.** 20.0% against 7.0%, and 19 of 34. Could not find why any one visit was missed.
- **Sceptic.** 15 of 34 did not name privacy. A bare text may look like a scam.
- **Money.** An empty slot is seldom refilled. Found no price for a visit.
- **Rules** (in place of Precedent). The starter's two Australian rows, on privacy and on software devices. Nothing on sending texts. (Correction, 16 February 2027: the starter now has rows on state health records laws and the Spam Act. RES-001 carries both.)

## Council, 10 February 2027

Each brief held the decision, the three options, the evidence rows and the member's own file.

**Round 1**

- **PER-001.** Pass. Backs B. "A day and a time is all I need. Please do not make me say why at the desk." Would say no if the clinic's name showed.
- **PER-002** (proto-persona). Pass with changes. Backs B. "At last, something to offer. One question, though. On Mondays I have no time for two."
- **Legal and risk.** Pass with changes. Backs B. "Nobody has asked whether the law allows these words or this yes. Ask before launch, and name who asks."
- **Security and privacy.** Pass with changes. Backs B. "C puts a health fact back on the lock screen by choice of the wrong person. Replies must confirm nothing, and must not be kept."
- **Operations.** Pass with changes. Backs C. "Someone who trusts today's text may ignore a bare one. Then we have made a missed visit, not saved one."

**Round 2**

- **Security and privacy.** Hold. "A richer wording is the harm itself."
- **Operations.** Shift to B. "If they see the exact words and number first, it is not a stranger's text. And the lead doctor should see what STOP does."
- **PER-001**, on STOP. Concede. "Stop at once is right. Ask me in person, not on the phone."

Leila Okoro, 10 February 2027: "Go. Draft the PRD." This mini run grades in two batches, so the yes came before any grade.

## Risk lenses, 12 February 2027

Flows read: the text going out, the yes, a STOP, any other reply, the weekly count.

- **Security and privacy.** Old number; saved contact name; an answer that names the clinic; a yes nobody was shown.
- **Legal and risk.** Texting rules not looked up; old ticks that may not be a yes.
- **Safety.** A STOP from someone else before a visit that mattered.
- **Operations.** Bare text ignored; a skipped step on a busy Monday.
- **Money.** Nothing on these flows.
- **Cut by the swap test.** "The database is breached": true of any PRD.

## Grill, 12 February 2027

**G1.** Floor shown: "Nobody's reminders are turned on without the patient's yes."
A. They stay on, in private words. B. Everyone goes off until asked.
Recommended A: B would stop 1,040 of 1,360 reminders overnight. Trade-off: an old tick may not be a proper yes.
Leila Okoro: "A, if the lawyer agrees. They are already on, we are not turning them on."

**G2.** A. STOP covers everyone on that number. B. We ask which patient.
Recommended A: B tells the holder there are two patients. Trade-off: one of them loses reminders they wanted.
Leila Okoro: "A. Asking would give it away."

**G3.** A. The yes holds. B. A new number needs a new yes.
Recommended B: a new phone may have a new audience. Trade-off: a patient who forgets to ask gets no reminder.
Leila Okoro: "B."

**G4.** A. The desk rings the patient. B. The lead doctor sets the line.
Recommended B: ringing can tell the wrong person. Trade-off: no answer until Dr Vale gives one.
Leila Okoro: "That is not mine to answer. Ask Dr Vale."

## Story cut, 15 February 2027

| Story | Size | What a person can now do | PRD rules | Confidence |
|---|---|---|---|---|
| STORY-001 | M, 3 days | Get a reminder that gives nothing away | 1 to 6, 16 | medium (0.6) |
| STORY-002 | S, 2 days | See the text before saying yes | 7 to 9, 15 | medium (0.6) |
| STORY-003 | M, 3 days | Stop the texts and reveal nothing | 10 to 14, 17 | medium (0.5) |

Every rule has one home. Jun Park: "Eight days for the three." The PRD names no build date to miss.
Baseline: 17 rules, no stories. Trade-off: STORY-001 alone still leaves the desk with one tick. Check date: 2027-03-28, 30 days after Q1 to Q3 are due; read stories finished, days in progress and re-cuts.
Leila Okoro approved the cut: "Yes, that order."
After the grade, 16 February 2027: STORY-002 is M, 3 days, and STORY-003 is M, 4 days. Jun Park: "Ten days for all of it: words, number, replies, calls, desk screen and count."

**Source check ran in the same context.** No fresh reader was available, so this is not an independent check. It found one fail, fixed: STORY-002 did not say the answer is deleted with the record (AC7 added).

## Changes shown before a yes

| Date | File | Before | After | Answer, Leila Okoro |
|---|---|---|---|---|
| 2027-02-08 | `factory/line.yaml` | model, prototype and design-review on; ready needs design-review | the three `enabled: false`; ready needs stories and test-basis | "Yes, switch those off." |
| 2027-02-08 | `context/strategy.md` | "No reminder without the patient's yes on record." | "Nobody's reminders are turned on without the patient's yes." | "Yes. The first one would stop everyone we text today." |
| 2027-02-12 | `prds/PRD-001-private-reminders.md`, Rule 6 | no rule | "Patients whose reminders are on when this release starts stay on, and get the private words from then." | "Yes." |
| 2027-02-12 | the same, Rule 11 | "STOP covers the patient the reminder was for." | "STOP covers every patient record with that mobile number." | "Yes." |
| 2027-02-12 | the same, Rule 15 | no rule | "A changed mobile number turns reminders off until Rule 7 is met again." | "Yes." |
| 2027-02-12 | the same, Q3 | "How many STOPs the patient did not send is too many?" | the same, and "what happens for a visit that must not be missed?" | "Yes, and it is Dr Vale's." |

## Label audit

- `ideas/IDEA-001-private-reminders.md`: "reminders off causes missed visits" became "the gap may have other causes too", `[I]`, because the export cannot show a cause.
- `research/RES-001-why-reminders-get-turned-off.md`: both rule rows marked unverified, because the starter's pages were not opened.
- `decisions/DEC-001-private-reminders-verdict.md`: the two complaints left out of the table, because one may be Patient 1, who already has a row.

## Rework after the two grades, 16 February 2027

Findings: `grader.md` and `grader-stories.md`. It sits here, not in a new run folder, to keep the example under 30 files. Leila Okoro saw each change below before answering.

| Change | Before | After | Answer, Leila Okoro |
|---|---|---|---|
| D4: PRD Rule 7, STORY-002 AC1, R9. Floor shown: "No message shows a health fact, a clinician or the clinic." | Screen words: "This is the whole text, and the number it comes from. Shall we send you these? We keep your answer and today's date for as long as we keep your record." | "This is the whole text, and the number it comes from. Other patients here get texts from the same number, so they may know it. Shall we send you these? We keep your answer and today's date for as long as we keep your record." What is left is an accepted risk | "I accept that. It tells less than today's text, and we say so at the desk." |
| D5: PRD Rule 14 | "When a stopped patient is next at the desk, the receptionist records "Patient sent it" or "Patient did not send it"." | "When a stopped patient is next at the desk, the receptionist asks, out of others' hearing, "Did you send the STOP? We count the answer without your name." A no adds one to that week's count. Nothing about who sent it goes on the record." | "Yes, count it. A note saying someone else is stopping their texts should not exist." |
| D5: PRD Rule 17 | "The weekly count also shows how many STOPs the patient did not send." | "The weekly count also shows how many patients said they did not send their STOP, as a total only." | "Yes." |
| D5: permission row 4 | no row | Receptionist counts; practice manager and lead doctor see the total; "Only the front desk can count this." | "Yes." |
| D6: PRD Rule 18, R10 | no rule | "Anyone who rings the number hears "This number cannot take calls. Ask the place you booked with." The call is not recorded." | "Yes, the same tone as the reply." |
| D7: PRD Dependencies, STORY-001, R11 | STORY-001 could go live alone | "The release goes live as one. STOP, other replies and calls (Rules 10 to 12 and 18) work before the first private reminder reaches a patient." | "Yes. We cannot say STOP and not stop." |
| D8: PRD Q2 and the Value test. Floor shown: "No new words go to a patient until the clinic's lawyer has read them." | Q2 blocks launch | Q2 blocks the Value test and launch | "Shown counts as well as sent. Yes." |
| PRD Q2 | "What do Australian rules on texts and privacy ask of these words, the sender and STOP?" | "Do Rule 1's words count as purely factual, and what does Victoria's health records law ask of what we keep?" | "Yes." |
| DEC-001, Feasibility reason (signed) | Jun Park's day for the words | the same, and Jun Park's ten days for all of it; score stays 4 | "Yes, and my Go stands." |
| PRD Dependencies, after the regrade | "The lawyer's answer to Q1 and Q2, before launch." | "The lawyer's answer to Q2, before the Value test, and to Q1, before launch." and "The count in Rule 14 can run high or low: a "no" at two visits counts twice, and a patient who never comes back is never asked." | "Fine. A mark that says we asked would give them away." |
| STORY-002 AC6 and AC8 | no way to turn reminders off at the desk | the receptionist can, the practice manager is refused (row 2) | "Yes, it was missing." |

Tom Brandt, asked which state law applies: "We are a private clinic in Victoria."
The new rules went through the gap lenses once. One question came up, two patients stopped by one STOP: the count is of patients, so each is asked and counted once.

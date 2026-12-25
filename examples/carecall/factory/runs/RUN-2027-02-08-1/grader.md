---
id: RUN-2027-02-08-1-grade
type: run
title: Grade for PRD-001 and 13 more at station grill
status: draft
station: grill
owner: Leila Okoro
links: [STORY-001, STORY-002, STORY-003, CTX-001, CTX-002, CTX-003, CTX-004, CTX-005, PER-001, PER-002, PER-003, IDEA-001, RES-001, DEC-001, PRD-001, PRD-001-grill, RISK-001]
sources: [prds/PRD-001-private-reminders.md, prds/PRD-001-grill.md, prds/RISK-001-private-reminders.md, decisions/DEC-001-private-reminders-verdict.md, research/RES-001-why-reminders-get-turned-off.md, ideas/IDEA-001-private-reminders.md, signals/2027-02-01-appointments-by-reminder.csv, signals/2027-02-02-front-desk-interviews.md, signals/2027-02-04-support-thread.md]
updated: 2027-02-16
graded: none
light: green
---

# Grade for PRD-001 and 13 more at station grill

## Inputs
- Output: 14 files, graded as one set: four in `context/`, the persona README and three personas, IDEA-001, RES-001, DEC-001, PRD-001, its grill record and RISK-001.
- Done when: each station's own line in `factory/line.yaml`, from signal to grill. For context, the Definition of done in `skills/build-personas/SKILL.md`.
- Definition of done: the skill that made each file. This is a mini example, so its declared cuts (seats, anti-persona, split run files) are not faults.
- Sources read: the three signals; the health and care starter; and only the Persona tests, Research lenses, Council, Risk lenses and Grill parts of the run record, which the outputs cite. Its other parts were not opened.
- Destination: the workspace. The next action is a draft (`write-workspace-draft`, Green).
- Plan: 35 figures, 13 evidence shares, 94 evidence labels; passes run in sequence. People's quoted answers (Leila Okoro, Jun Park) are their own record.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Every station's clauses are met, signal to grill |
| Definition of done | fail | PRD-001: screen words and the who may change it table miss a rule (finding 2) |
| Numbers | pass | 35 traced, 0 wrong, 0 untraced. CSV: all eight rows, no filter |
| Claims | pass | No label contradicts its source. Both Australian rules match the starter |
| Labels | pass | All 13 evidence shares recomputed and equal |
| Contract | pass | One gap, finding 6 |
| Frontmatter | pass | |
| Links | pass | Every id and path resolves |
| Voice | pass | |
| Destination | pass | No patient is named or can be picked out. Nothing is set to send |

| Artifact | Result |
|---|---|
| Context, README and three personas | pass |
| IDEA-001 | pass, one minor |
| RES-001 | pass |
| DEC-001 | pass, one minor |
| PRD-001 | fail, two majors and one minor |
| PRD-001-grill | pass, one minor |
| RISK-001 | fail, one major |

## Findings
1. Major. Definition of done. RISK-001, Register. The biggest way left to expose a patient is missing. The fixed number (PRD Rule 2) is shown to every patient at the desk (Rule 7), and CareCall is live at one clinic. So a relative who is also a patient there knows the number, and with it the clinic, the day and the time. The grill's G2 already pictures two patients on one phone. The floor says no message shows "the clinic". R6 covers only a saved contact name. Fix: add this risk with a control and an owner, or have Leila Okoro accept it by name. The cheapest control is to tell the patient at the desk that other patients may know the number.
2. Major. Definition of done. PRD-001, Rules 9 and 14 and the screen words. Rule 14 stores "Patient sent it" or "Patient did not send it". Rule 9 says the record keeps only "the answer (yes, no or STOP) and its date". The screen promises "your answer and today's date". A note that someone else is stopping a patient's texts is sensitive, the patient is never told of it, and no row in the who may change it table says who sees it. Fix: add it to Rule 9, the screen words and the table, or count it without keeping it on the record.
3. Major. Rules. PRD-001, Rules 2, 10 and 12. No rule says what someone hears if they ring the number. Rule 12 covers replies only, though PER-003's card names ringing back. A greeting that names the clinic or CareCall would undo the private words. Fix: add a rule that calls are not answered, or get a fixed message that names nobody. Add it to RISK-001.
4. Minor. Consistency. PRD-001, Value test. The desk shows the new words to ten patients before the build, but Q2, the lawyer's reading, blocks only launch. The floor reads "No new words go to a patient until the clinic's lawyer has read them." It may mean sent, not shown. Fix: make Q2 block the Value test too, or say which is meant.
5. Minor. Claims. DEC-001, Feasibility 4 (and PRD-001's Build row). Jun Park's "a day" is about changing the words. It says nothing of STOP, a number that takes replies, the yes on record or the weekly count. Fix: ask Jun Park about those, or say the score covers the words only.
6. Minor. Contract. PRD-001-grill, Decisions reached. D1 to D3 are root decisions kept here, with no trade-off. For D2, the other patient on the number loses reminders without knowing. Fix: add one trade-off to each.
7. Minor. Numbers. IDEA-001, Success metric. "Over eight weeks" does not say the export has no row for the week of 28 December, so the weeks are not in a row. Fix: "eight weeks between 30 November and 31 January, with none for 28 December".

## Unverifiable
- The OAIC and TGA pages were not opened. RES-001 and PRD-001 say so and send both to a lawyer.

## Assumptions to state
- Release 1 is live by about 19 April 2027, or eight weeks cannot be read on 14 June.
- The baseline weeks, which span the holidays, are like the weeks after launch.
- The desk can ask a patient about a STOP without the person who shares the phone hearing.

## Contract
- Baseline: 35 figures traced, none wrong; 94 evidence labels, none contradicted; 9 of 10 rubric rows pass; three majors and four minors over 14 files.
- Trade-off: the cheapest fix is one new risk, one new rule and a longer screen sentence. It costs the PRD a little of its plainness at the desk.
- Confidence: high on the figures and finding 2; medium on finding 1, which a different number for each patient would remove.
- Check date: 2027-02-13, the regrade of PRD-001 and RISK-001.

The first grade was a fail, light red. The regrade below replaces it.

## Regrade, 16 February 2027

Nine files that said `graded: none`, and the README. The run record was read this time for the owner's answers, as the task allowed. It covers the findings here and in `grader-stories.md`.

| Artifact | Result |
|---|---|
| IDEA-001, RES-001, DEC-001, PRD-001, PRD-001-grill, RISK-001 | pass |
| STORY-002, STORY-003 | pass |
| STORY-001 | fail, one major |
| README | pass, one minor |

**Closed: all 13 earlier findings.** The seven here: the shared number is R9, accepted by name and said at the desk; who sent a STOP is only counted; Rule 18 covers calls; Q2 holds up the Value test; Feasibility cites Jun Park's ten days; each decision has its trade-off; the eight weeks are named. The six in `grader-stories.md`: STORY-003 is in the gate; STORY-002 AC6 and AC8 cover turning off at the desk; the four wording fixes are in.

**In step.** All 18 rules and four permission rows are in a story, and every screen word matches. R9 to R11 match D4, D6 and D7. The one break is finding 1.

### Findings
1. Major. Definition of done. STORY-001, Open questions. "Q1, Q2 and Q3 in the PRD hold the launch, not the build" contradicts the PRD. Evidence: Q2 blocks "The Value test, launch", that test runs "before the build", and "A kill at Problem or Value stops the work". An engineer who trusts the story could spend ten days on work the test then stops. Fix: "Q1 and Q3 hold the launch. Q2 holds the Value test, which must pass before the build."
2. Minor. Consistency. PRD-001, Dependencies. "The lawyer's answer to Q1 and Q2, before launch" leaves out the Value test. Fix: "Q2 before the Value test, Q1 before launch".
3. Minor. Rules. PRD-001, Rule 14. Nothing records that a patient was asked, so the desk may ask again at the next visit and count the same no twice. Rule 17 says it counts patients. Fix: keep only that the question was asked, and tell the patient, or clear Rule 13's note once it is.
4. Minor. Claims. README, last paragraph. It says the reworked files wait for a new grade. Fix: say what this regrade found, once STORY-001 is settled.

### Contract
- Baseline: 13 of 13 findings closed; one major and three minors new. The word, set and size scripts pass.
- Trade-off: the fix is one line in STORY-001. It costs an early start on the build.
- Confidence: high. Finding 1 reads straight from the two files.
- Check date: 2027-02-17, the regrade of STORY-001.

The regrade was a fail, light red. The second regrade below replaces it.

## Second regrade, 16 February 2027

Only the four regrade findings were checked. STORY-001 passes and PRD-001 keeps its pass.

- Finding 1, STORY-001: closed. Its open questions now match the PRD's Q1 to Q3.
- Finding 2, PRD-001 Dependencies: closed.
- Finding 3, PRD-001 Rule 14: closed as a stated limit, on the owner's yes in the run record.
- Finding 4, README: the old line is gone, but the new one is wrong (finding 1 below).

### Findings
1. Minor. Claims. README, last paragraph. "Two stories, which were reworked and passed on a second grade" is not true of STORY-001, which failed the regrade and passed here, on its third grade. Fix: "which were reworked and passed: STORY-001 on its third grade, the rest on their second".
2. Minor. Claims. PRD-001, Dependencies. "The count in Rule 14 is a ceiling" holds only for patients who said no. As the safety measure it can also run low, because a patient who never comes back to the desk is never asked. Fix: "can run high or low", with both reasons.

### Contract
- Baseline: four findings checked, three closed, one replaced; two minors new. The workspace, set and size checks pass.
- Trade-off: none needed.
- Confidence: high. Each line was read beside its source.
- Check date: 2027-03-18, whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green

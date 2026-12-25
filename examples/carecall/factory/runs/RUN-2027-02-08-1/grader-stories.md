---
id: RUN-2027-02-08-1-grade-stories
type: run
title: Grade for STORY-001, 2 more stories and the README
status: draft
station: stories
owner: Leila Okoro
links: [STORY-001, STORY-002, STORY-003, PRD-001, RISK-001]
sources: [stories/STORY-001-send-a-private-reminder.md, stories/STORY-002-show-the-text-before-a-yes.md, stories/STORY-003-stop-reminders-by-text.md, prds/PRD-001-private-reminders.md, prds/RISK-001-private-reminders.md]
updated: 2027-02-15
graded: none
light: green
---

# Grade for STORY-001, 2 more stories and the README

## Inputs
- Output: the three files in `stories/`, as a set, and `README.md`
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md
- Sources read: PRD-001, RISK-001, the grill record, DEC-001, IDEA-001, the personas, the glossary, the three signals, the workspace settings, and the health and care starter's risks page
- Also seen: a word search of `run-record.md`, to test what the README says of it. It showed some lines of the doer's working. No finding rests on them
- Destination: the next action is drafting test bases in the workspace, `write-workspace-draft`
- Plan: every criterion, example row and brief line against the PRD; then every PRD rule and permission row against the stories; then the README. Passes run in sequence
- This pass is also the fresh source check

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | 1 S and 2 M, each with criteria, examples, a brief and a PRD link |
| Definition of done | fail | The first story cannot safely go live alone (1); a PRD permission row is in no story (2) |
| Numbers | pass | Every example result follows from its rule; 0 wrong. The export's totals add up |
| Claims | fail | All 20 criteria say what their cited PRD line says, and all screen words match. The README overstates one (6) |
| Labels | pass | Stories carry no claim labels; invented values are marked illustrative |
| Contract | pass | Confidence and check date are in the track record; see Unverifiable |
| Frontmatter | pass | |
| Links | pass | |
| Voice | pass | |
| Destination | pass | No personal data; nothing Amber or Red is set to run |

By output: STORY-001 fail, STORY-002 fail, STORY-003 pass, README pass with one minor.

## Findings
1. Major. Definition of done. STORY-001, build brief, Must hold. The gate for real patients names only Q1, Q2 and Q3. With those answered and this story built alone, every patient with reminders on is told "Reply STOP to end these" and nothing acts on STOP. Evidence: PRD-001 Rule 10 turns reminders off at once, and STORY-003 holds it. Fix: add to that line "and STORY-003 is built".
2. Major. Definition of done. STORY-002. Row 2 of the PRD's who may change it table is in no story: the receptionist can turn reminders off, and the practice manager who tries sees "Only the front desk can change this." The brief replaces the tick, which is how the desk turns reminders off today, and AC1 to AC3 start only from reminders off. A patient who asks the desk to stop has no way out. Evidence: PRD-001, row 2; the front desk interviews, "I just untick it." Fix: add one criterion for the desk turning reminders off and the refusal, citing row 2, with an example row and a test. That makes eight criteria, the most allowed.
3. Minor. Claims. STORY-001, Open questions. "Q1 and Q2 in the PRD hold the launch" leaves out Q3. Evidence: PRD-001 Q3 blocks "The safety guardrail, launch", and the story's own brief names it. Fix: "Q1, Q2 and Q3".
4. Minor. Definition of done. STORY-001, story line. "so that nobody nearby learns about my visit" promises more than AC1 gives: the text still shows a day, a time and that something is booked. The story standard says the gain promises no more than the criteria deliver. Fix: "so that nobody nearby learns what my visit is for".
5. Minor. Definition of done. STORY-002, Out of scope. "Asking a patient who was stopped by text: STORY-003" reads as asking for a new yes, which STORY-003 sends back to STORY-002. Evidence: STORY-003 AC5 only asks who sent the STOP. Fix: "Asking a stopped patient who sent the STOP: STORY-003".
6. Minor. Claims. README, What they found. "They were turning them off, because someone else sees their phone" gives one cause for all. Evidence: the support thread's tally is 19 of 34; 6 said too many messages and 9 gave no reason. Fix: "mostly because", or "19 of the 34 said someone else sees their phone".

## Unverifiable
- The cut's baseline and trade-off: they are not in the stories or the track record, and the run record was not opened in full because it holds the doer's working.
- The two legal pages: neither was opened. The README sends readers to a lawyer.

## Assumptions to state
- Release 1 goes live as a whole. No story says so.
- The README's "No artifact has been graded yet" is true today and must change once grades are set.

## Contract
- Baseline: 20 criteria, 21 example rows, 17 rules and 3 permission rows checked; 8 of 10 rubric rows pass. Word and set scripts exit 0.
- Trade-off: the cheapest fix is one clause in STORY-001 and one criterion in STORY-002. STORY-002 is then at the limit of eight and may take more than two days.
- Confidence: high. Both majors can be read straight from the PRD and the stories.
- Check date: 2027-02-16, the re-grade of STORY-001 and STORY-002.

GRADE: fail LIGHT: red

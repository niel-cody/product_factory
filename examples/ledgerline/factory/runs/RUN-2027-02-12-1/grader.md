---
id: RUN-2027-02-12-1-grade
type: run
title: Regrade for PER-001 and 8 more, context to stories
status: draft
station: stories
owner: Nia Calloway
links: [PER-001, RES-001, DEC-002, PRD-001, PRD-001-grill, RISK-001, STORY-001, STORY-002, STORY-003, RUN-2027-02-08-1-grade, RUN-2027-02-11-1-grade]
sources: [context/personas/freelancer-paid-late-and-in-parts.md, research/RES-001-why-paid-is-wrong.md, decisions/DEC-002-upload-a-statement-never-a-bank-login.md, prds/PRD-001-status-from-money-received.md, prds/PRD-001-grill.md, prds/RISK-001-status-from-money-received.md, stories/STORY-001-show-what-is-paid-from-an-uploaded-statement.md, stories/STORY-002-list-each-part-payment-with-its-date-and-the-balance.md, stories/STORY-003-put-a-wrong-paid-status-right.md, README.md, factory/runs/RUN-2027-02-08-1/grader.md, factory/runs/RUN-2027-02-11-1/grader.md, factory/runs/RUN-2027-02-08-1/checks.md, factory/runs/RUN-2027-02-08-1/transcript.md, factory/runs/RUN-2027-02-12-1/transcript.md, signals/2027-02-01-freelancer-interviews.md, signals/2027-02-02-support-thread.md, signals/2027-02-04-january-invoices.csv]
updated: 2027-02-12
graded: none
light: green
---

# Regrade for PER-001 and 8 more, context to stories

## Inputs
- Output: the nine artifacts reworked after the first two grades, and `README.md`
- Done when: the `done_when` of research, verdict, prd, grill and stories in `factory/line.yaml`; for PER-001, the Definition of done in `skills/build-personas/SKILL.md`
- Definition of done: the same skills as the first two grades
- Sources read: the first two grades, the three signals, the checks, both transcripts and the financial services starter
- Destination: test basis, class `write-workspace-draft`
- Plan: 14 earlier findings, the four changes Nia Calloway agreed, and PRD, register and stories read against each other

## Earlier findings
| Grade | Finding | Result |
|---|---|---|
| RUN-2027-02-08-1 | 1. RES-001, starter rules | closed: both rules added, unverified, and the tally of 9 matches its table |
| RUN-2027-02-08-1 | 2. DEC-002, confidence | closed: 0.5 in the file and the track record |
| RUN-2027-02-08-1 | 3. PER-001, few and large | closed: split, each half cited to its own file |
| RUN-2027-02-08-1 | 4. PRD-001, who compares by hand | closed: one of three |
| RUN-2027-02-08-1 | 5. PRD-001, "Client says paid" | closed: row 4 and D5 |
| RUN-2027-02-08-1 | 6. Grill, who refused | closed: one freelancer |
| RUN-2027-02-08-1 | 7. DEC-002, first draft | closed: cited to the transcript |
| RUN-2027-02-08-1 | 8. RES-001, lens clash | partly closed: see finding 1 |
| RUN-2027-02-08-1 | 9. RISK-001, starter rows | closed: R1, R2 and R3 name them |
| RUN-2027-02-11-1 | 1. STORY-002, receipts hidden from support | closed: AC6, E6 and a test |
| RUN-2027-02-11-1 | 2. README, tax rules | closed |
| RUN-2027-02-11-1 | 3. STORY-001, Q3 | closed: tagged on AC2, card numbers named |
| RUN-2027-02-11-1 | 4. STORY-001, tests | closed: both lines say what fails them; E8 added |
| RUN-2027-02-11-1 | 5. STORY-003, tests | closed: E6 added, both lines say what fails them |

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | |
| Definition of done | pass | All size and story scripts exit 0 |
| Numbers | pass | Invoice figures unchanged and traced; new story sums right |
| Claims | pass | One minor (finding 1); new rule lines match the starter and are marked unverified |
| Labels | pass | Evidence shares match the labels |
| Contract | pass | No whole is held above its part |
| Frontmatter | pass | |
| Links | pass | |
| Voice | pass | |
| Destination | pass | R3 and R5 still wait for Nia Calloway |

**In step.** Row 4 of the PRD, D5 and STORY-003 AC7 use the same refusal words. Row 2 is in STORY-001 AC7, STORY-002 AC6 and STORY-003 AC6. All 12 rules are in a story. Q1 and Q2 match R3 and R1. The four changes read as Nia Calloway agreed them.

## Findings
1. Minor. Claims. RES-001, Where the lenses disagree. "User and Evidence say money received should replace the button". Evidence: their returns in `checks.md` say only that the button is wrong and records a promise. Fix: "User and Evidence say the button records a promise and is often wrong."

## Unverifiable
- The law itself. The lines match the starter, whose authors could not open the pages.

## Assumptions to state
- An old invoice marked Paid by hand, with no money in, stays Paid under rule 12 until a receipt is confirmed.

## Contract
- Baseline: 13 of 14 earlier findings closed, 1 partly; 10 of 10 rubric rows pass; 1 new wording of an old minor
- Trade-off: none needed
- Confidence: high on the fixes, medium on the law, because no page was opened
- Check date: 2027-03-14, whether anything passed here turned out wrong

GRADE: pass LIGHT: green

After this grade, the one minor left was fixed as the grader worded it.

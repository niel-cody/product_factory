---
id: RUN-2027-07-01-2-grade-reversal
type: run
title: Grade for DEC-065 and 4 more at station read-back
status: draft
station: read-back
owner: Sam Rivera
links: [DEC-065, DEC-008, DEC-012, DEC-004, PRD-002, MOD-002, RISK-002, MET-001]
sources: [decisions/DEC-065-tentative-times-stay-on-sale.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-004-undecided-departures-close.md, factory/runs/RUN-2027-07-01-1/impact.md, factory/runs/RUN-2027-07-01-1/pending-changes.md, factory/runs/RUN-2027-07-01-1/sam-answers.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, record/MET-001-calendar-sync-pilot-review.md, record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv, signals/2027-06-30-late-payer-totals.md, prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md]
updated: 2027-07-01
graded: none
light: red
---

# Grade for DEC-065 and 4 more at station read-back

The reversal itself is sound, and Sam Rivera's words are exact. One thing fails it: DEC-065 is surer than an open question it says it rests on.

## Inputs

- Output: DEC-065, `impact.md` and `pending-changes.md` in `factory/runs/RUN-2027-07-01-1/`, and DEC-008 and DEC-012 as amended. Graded as one set and each alone
- Done when: "every call due is compared with what happened, the track record is updated and corrections are logged"
- Definition of done: skills/decision-log/SKILL.md, with its pages on the decision's home and on change and impact
- Sources read: those in the frontmatter, the track-record rows of every decision named, and the screens and code in `designs/` and `build/`, searched by hand
- Destination: the workspace. Next action once passed: ten changes to approved PRD-002 (`amend-approved-artifact`, Amber)
- Plan: every quote against `sam-answers.md` and the grill; every before text and line number against the live file; every citation searched for afresh. Passes run in sequence, with no sub-agents

## Each file alone

| File | Alone | Majors | Minors |
|---|---|---|---|
| DEC-065 | fail | 1 | 1 |
| `impact.md` | pass | 0 | 2 |
| `pending-changes.md` | pass | 0 | 0 |
| DEC-008 | pass | 0 | 0 |
| DEC-012 | pass | 0 | 0 |

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | The due calls carry Sam Rivera's outcomes in the track record, and the correction is logged |
| Definition of done | fail | "No confidence is above that of a decision or open question the call rests on" (finding 1) |
| Numbers | pass | 398, 61, 15.3%, 14 and 121 match the totals file. 2027-09-14 is six weeks after 3 August |
| Claims | pass | Every quote is word for word |
| Labels | pass | Evidence shares confirmed: DEC-065 10 of 21 = 0.48, DEC-008 3 of 9 = 0.33, DEC-012 4 of 10 = 0.40 |
| Contract | fail | DEC-065's confidence (finding 1). The other three parts hold |
| Frontmatter | pass | DEC-008 and DEC-065 link each other |
| Links | pass | Every path exists |
| Voice | pass | Nothing found |
| Destination | pass | Nothing approved was changed. PRD-002, MOD-002 and RISK-002 read as before |

## Findings

1. Major. Contract. DEC-065, Confidence and the status line. "Low (0.4) ... and it rests on an open question: what the guide is told." That question is Q9, and `pending-changes.md`, change 5, gives it "low (0.3): no guide has been asked". The same file takes MOD-002 and RISK-002 down to 0.3 because they rest on Q9. Rule: `standards/output-contract.md` fails "A confidence for a whole bet above the confidence of a part it depends on". Sam Rivera did say "0.4 is fair", but nothing on file shows they were told of this clash. Fix: put it to them. Either DEC-065 goes to 0.3, and DEC-012 with it, or it stays at 0.4 and the cell says why Q9 does not bear on the call.
2. Minor. Definition of done. DEC-065, Context and Trade-off. The grill took DEC-008 because it "keeps D3's rule that a wrong open costs more than a wrong close". That rule is the reasoning behind DEC-004 (D3), an outfitter decision still held. DEC-065 weighs it the other way for tentative times and names neither DEC-004 nor who pays: a traveller whose trip is cancelled. Rule: "every related decision is named; a contradiction with a held decision was put to the person". Fix: name DEC-004 in Context, say whether its rule still stands, and add the traveller to the trade-off.
3. Minor. Definition of done. `impact.md` against `pending-changes.md`, on MOD-002. Row 15 says line 132 (R7) is "unchanged: settled for the pilot", and change 19 rewrites it. Row 14 says the case should read "the firm time alone closes it", and change 11 deletes it, marked "agreed in `impact.md`, rows 12 to 14". Rule: the list says "what it should say". Fix: correct rows 14 and 15, and mark both changes as new when they go to Sam Rivera.
4. Minor. Definition of done. `impact.md`, "How the search ran". It says the code in `build/` was searched for `tentative`, but no row holds `build/lib/ics.mjs`, which reads the mark, or the test calendar `robin.ics`. Rule: "Every citation is in `impact.md`". Fix: add one row, no change, as the mark is still kept.

## Unverifiable

- The table "Tested on a copy" in `pending-changes.md`. I did not apply the 34 changes, so its word counts are the doer's.
- Whether a tentative time often becomes firm. Nobody counted, as DEC-065 says.

## Assumptions to state

- MOD-002's and RISK-002's changes still wait for Sam Rivera. That is right, since their yes was to a list that did not show the words.
- DEC-019, DEC-023 and DEC-027 stand at 0.5 above DEC-012's 0.4. `impact.md` asks Sam Rivera about them by 2027-07-14, so this is not a finding.
- Row 40 of `impact.md` gives line 62 of `tests/STORY-026-results.md`. That file is being edited by other work, and the words now sit on line 69.
- DEC-065's check on 2027-09-14 names what is read, but no number that would mean the call was wrong.
- DEC-012 passes as it stands. If finding 1 takes DEC-065 to 0.3, DEC-012 must follow and be graded again.

## Contract

- Baseline: 21 labels in DEC-065 checked; every quote, before text and line reference compared with its file; 8 of 10 rubric rows pass
- Trade-off: the cheapest fix is one question to Sam Rivera and one cell. PRD-002's ten changes wait a little longer, with no cost before 3 August
- Confidence: high. Both figures in finding 1 are in the doer's own files. A line showing why Q9 does not bear on the call would change it
- Check date: 2027-07-02, the regrade after the fix

GRADE: fail LIGHT: red

---
id: RUN-2027-03-18-1-grade
type: run
title: Re-grade for PRD-002 and 11 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, PRD-002-grill, RISK-002, DEC-059, DEC-060, DEC-061, DEC-062, DEC-002, DEC-007, DEC-009, DEC-024, DEC-058]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-059-guide-marks-own-booking.md, decisions/DEC-060-held-seat-can-be-paid.md, decisions/DEC-061-second-guide-ends-sync.md, decisions/DEC-062-sync-goes-on-until-14-july.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-009-pilot-starts-by-12-may.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-058-release-1-is-solo-guides-only.md, factory/runs/RUN-2027-03-18-1/sam-answers.md, factory/runs/RUN-2027-03-10-1/grill-transcript.md, factory/runs/RUN-2027-03-10-1/drafts.md, factory/runs/RUN-2027-03-10-1/grader.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-03-04-engineering-estimate.md, signals/2027-03-17-data-protection-adviser-second-note.md, signals/2027-03-18-engineering-price-for-the-new-rules.md]
updated: 2027-03-19
graded: none
light: green
---

# Re-grade for PRD-002 and 11 more at station grill

## Inputs
- Outputs: PRD-002 as amended on 18 March, the grill record, RISK-002, DEC-059 and DEC-024's edit, read in full. DEC-060 to DEC-062 and the edits in DEC-002, DEC-007, DEC-009 and DEC-058 have not changed, and were checked only against the amended PRD.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definitions of done: grill-me, write-prd, risk-register and decision-log, with their format templates.
- Sources read: the files under `sources` above. The other signals were traced in the first grade, and the figures taken from them have not changed.
- Destination: the workspace, then the next station (`write-workspace-draft`, Green).
- Plan: the new figures and dates, 56 `[E]` labels, each of the nine answers and each before and after against the PRD, then every changed rule against the other rules, the screen words and the decisions. One pass, no sub-agents. MOD-002 was not graded or counted.

## Grade for each output

| Output | Grade | Findings |
|---|---|---|
| PRD-002 | fail | major 1; minors 2, 3, 4 |
| DEC-059 | pass | minors 5, 6 |
| RISK-002 | pass | minor 7 |
| DEC-024, edit | pass | minor 8 |
| PRD-002-grill | pass | minor 9 |
| DEC-060, DEC-061, DEC-062 | pass | none |
| DEC-002, DEC-007, DEC-009, DEC-058, link edits | pass | none |

## The eleven findings of the first grade
Ten are closed: 1 to 10, with 6 overtaken by D11. Finding 11 is half closed (finding 8 below).

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | No open branch. All nine answers of 18 March are in the PRD, and every "After" line shown to Sam Rivera is there |
| Definition of done | fail | The connect screen (finding 1). PRD size script exits 0: 2,475 of 2,500 words, 29 rules. Register size script exits 0: 745 words, 12 risks |
| Numbers | pass | 0 wrong, 0 untraced. The five prices sum to nine days, and 7 May and 11 May recompute from a 22 March start |
| Claims | pass | Each `[E]` source exists and supports its line. One line leaves out a condition (finding 3) |
| Labels | pass | Evidence shares recomputed and equal: PRD-002 0.72, RISK-002 0.62, DEC-059 0.45, DEC-060 0.45, DEC-061 0.36, DEC-062 0.31, DEC-024 0.36. One fact in DEC-059 lacks its source (finding 6) |
| Contract | fail | DEC-059's check cannot be read as written (finding 5), and DEC-024 gives two check dates (finding 8) |
| Frontmatter | pass | |
| Links | pass | |
| Voice | pass | The voice check passes |
| Destination | pass | Nothing is set to run without a person |

## Findings
1. Major. Definition of done. PRD-002, connect screen (rule 4). The cut to two sentences broke the promise to say what is kept and when it goes, in two ways. (a) It no longer names the count of closes that rested only on a tentative time, which rule 23 keeps. The words before the cut did, the adviser's first note allows the counts "if the guide is told", and `prd-format.md` says a count the screen does not name "breaks the promise the screen makes". (b) It says "everything goes when you remove the calendar", but rule 20 deletes only the link and the busy times, and rule 29 keeps the counts and closing times until the pilot is read. Fix: "... and these all go when you remove the calendar. Until 30 June 2027, even if you remove it, we also keep how often, and when, your calendar closes a departure, and how often only for a tentative time." Sam Rivera should confirm that the closing times outlast a removal, because the adviser says to treat them as the guide's.
2. Minor. Definition of done. PRD-002, rule 28 beside rules 17 and 19. "The next read closes or reopens it" has no answer for a calendar that cannot be read. Rule 17 holds only what is already closed, so a departure newly listed or moved onto a busy time Waypoint already holds stays on sale until a read works. The case for D11, that the next read comes "within 30 minutes anyway", does not cover this. Fix: ask Sam Rivera, then say it in rule 28 or a new rule. The cheapest answer is a line telling the guide to close it by hand.
3. Minor. Claims. PRD-002, Why 3 and the Build row. "By 7 May" leaves out the source's condition, "Starting on 22 March". Order puts the prototype before the build, and the Value stage can stop it, so the prototype has until 22 March, or uses up the few working days between 7 and 12 May. Fix: add "if the build starts on 22 March" to the Build row.
4. Minor. Definition of done. PRD-002, rule 29. The adviser said of the closing time, "Keep it for the pilot only". Rule 29 deletes closing times by 30 June, but Order 4 keeps reading after that, and no rule stops new closing times being kept. Fix: "Waypoint keeps the counts and closing times during the pilot only."
5. Minor. Contract. DEC-059, Check date. It reads "how many marked entries turned out to be real sales" from support's record. That record holds where the other sale was made, not whether the guide had marked the entry, and rule 7 deletes the mark once the time ends. Fix: have support ask the guide, for each pilot double-booking, whether they had marked that entry.
6. Minor. Labels. DEC-059, Confidence. "It costs three days" is a fact from the engineering lead's note of 18 March, but sits under `[I]`, and the note is not in `sources`. Fix: cite `signals/2027-03-18-engineering-price-for-the-new-rules.md` in both places and recount the share.
7. Minor. Claims. RISK-002, R4 and R9. R4 says the guide "is messaged after the next read" when a late checkout completes. Under D16 a departure is listed once until its clash clears, so if it was already listed no message comes. R9's "one message after each read that finds a new clash" has the same gap. Fix: "messaged, unless that departure is already listed; the guide calendar shows it".
8. Minor. Contract. DEC-024. The Check date row moved to the second release's pilot, but the status line under Decision still says "check date 2027-06-30", and so does its open track-record row. Fix: change the status line, and note the move on the row.
9. Minor. Claims. Grill record, Edit note. "The rest of this session stays as it was" is not so: two lines under Changes made to the PRD (the `drafts.md` line and the cuts) were corrected after the confirmation. Fix: name them in the note.

The PRD has 25 words to spare. Findings 1 to 4 need about 30 to 35. "Six words to know." (4) and "such as a printed rota" (5) can go.

## Notes, not counted
- D12 says "Only a read or a removed calendar opens a departure"; D9 and Order 4 have the guide open them by hand once sync has stopped. The rules are clear. "While sync runs," at the front of D12 would settle it.
- DEC-060 still says "if the adviser allows the closing time", and DEC-061 still rests its confidence on Q7 at 0.4. Both questions are answered. Neither call changes, and DEC-061 is still capped by DEC-058 at 0.4. Tidy them at the next edit.

## Unverifiable
- That the rules changed on 18 March went through the gap lenses. No file named here shows it.

## Assumptions to state
- If sync stops after the July decision, Waypoint deletes the links and busy times it still holds.
- A second private sale on a departure already listed as a clash brings no message (D16), so the guide sees it only by opening Waypoint.
- DEC-060's count of payments after a close will also take in seats held after the close, which D14 now allows.

## Contract
- Baseline: 0 figures wrong and 0 untraced; 56 `[E]` labels, all supported, one short of a condition; 7 of 7 evidence shares confirmed; 8 of 10 rubric rows pass; 1 major and 8 minors.
- Trade-off: the cheapest fix is about 15 words on the connect screen, which leaves it at two sentences but makes the second one longer.
- Confidence: high. Every new source was read in full. An answer on whether closing times outlast a removal could change the wording of finding 1.
- Check date: 2027-03-20, the re-grade after the fixes.

GRADE: fail LIGHT: red

---
id: RUN-2027-03-08-1-grade
type: run
title: Grade for PRD-002 and 2 more at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-002, RISK-002, DEC-058]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-058-release-1-is-solo-guides-only.md, ideas/IDEA-002-guide-calendar-sync.md, factory/runs/RUN-2027-03-08-1/lens-returns.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-009-pilot-starts-by-12-may.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-013-departure-end.md, decisions/DEC-019-zone-less-busy-times.md, decisions/DEC-022-feed-link-kept-secret.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-024-held-seat-refused-at-close.md, prds/PRD-001-guide-calendar-sync.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-03-04-engineering-estimate.md, context/strategy.md, context/glossary.md, record/track-record.md]
updated: 2027-03-08
graded: none
light: red
---

# Grade for PRD-002, RISK-002 and DEC-058 at station prd

## Inputs
- Output: `prds/PRD-002-calendar-sync-for-solo-guides.md`, `prds/RISK-002-calendar-sync-for-solo-guides.md`, `decisions/DEC-058-release-1-is-solo-guides-only.md`, and IDEA-002's link and newest change log line
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: skills/write-prd/SKILL.md, skills/risk-register/SKILL.md, skills/decision-log/SKILL.md
- Sources read: those in the frontmatter, plus the frontmatter of PER-001 and PER-004
- Destination: `grill-me` in PRD mode, a workspace draft (`write-workspace-draft`, Green)
- Plan: every figure, all 62 labelled claims and every link; one quote from Sam Rivera, used in two files; passes run in sequence

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Every clause met; IDEA-002 and DEC-002 linked |
| Definition of done | fail | write-prd and risk-register met. decision-log: no track-record row, no impact list, confidence too high (findings 2 to 4) |
| Numbers | pass | All traced or recomputed, 0 wrong, 0 untraced |
| Claims | fail | by level: L1 7, L2 2, L3 25, L4 4, L5 1, L6 0; 21 inference, 2 assumption; unsupported 0. PRD-002 cites DEC-008 but drops half of it (finding 1); one overreach (finding 5) |
| Labels | pass | Evidence share stated 0.7, 0.54 and 0.50; recomputed 0.70, 0.54 and 0.50 |
| Contract | fail | DEC-058's confidence (finding 2) |
| Frontmatter | pass | Fields valid; links incomplete, minor (findings 6 and 7) |
| Links | pass | Every linked id and path exists |
| Voice | pass | No em dash, banned word or title case heading |
| Destination | pass | No personal or named customer data; nothing Amber or Red is set to run alone |

Size: PRD-002 is 2,492 words of 2,500, with 23 rules, the longest 40 words. RISK-002 is 685 words of 1,200, with 12 risks. Both scripts exit 0.

## Findings
1. Major. Claims. PRD-002 rules 5, 10 and 23. Rule 10 cites DEC-008 but the PRD drops the other half of that held decision without saying so, and the tentative mark in rule 5 is then stored for no stated use. Evidence: DEC-008 says "The pilot counts closures from tentative times that never firmed up, and above one in ten rule 2 is looked at again", and its check date reads that count. PRD-002 has no such count; rule 23 counts all closures together. Fix: add the count, or ask Sam Rivera in Open questions whether to drop it, and the stored mark with it.
2. Major. Contract. DEC-058, Decision and Output contract. Confidence 0.6 is above the parts the call rests on. Evidence: DEC-009, which sets the May start, is 0.5. DEC-058 would rise "if the pilot halves double-bookings", a result PRD-002 rates 0.4. Rule: "No confidence is above that of a decision or open question the call rests on." Fix: lower it to 0.4, or say why those parts do not bear on it, and name DEC-009.
3. Major. Definition of done. `record/track-record.md`. DEC-058 has no row. Evidence: the id appears only in the note of PRD-002's row, which records a different call. Rule: "The track record holds one row per decision". Fix: add a DEC-058 row, with its corrected confidence and check date 2027-06-30.
4. Major. Definition of done. DEC-058 has no impact list. Evidence: this run folder has no `impact.md`, and the workspace's only one belongs to RUN-2026-12-21-7. DEC-058 says PRD-002 "replaces PRD-001", yet PRD-001 is still approved, carries no pointer to DEC-058, and its track-record row of 2026-12-20 is still open with no note. Rule: "Every citation is in `impact.md`". Fix: write `impact.md`, and put PRD-001's pointer to Sam Rivera as an Amber change.
5. Minor. Claims. PRD-002, Why, opening paragraph. "The copy now ends in 3.5 double-bookings per 100 bookings" makes the copy the cause of all 43. Evidence: the CSV gives the rate and no such cause; 14 of the 43 came from "phone and website sales and rotas". Fix: "Our pilot guides now have 3.5 double-bookings per 100 bookings".
6. Minor. Frontmatter. PRD-002 `links`. DEC-009, DEC-023 and DEC-024 are relied on in the body and missing from `links`. Fix: add them.
7. Minor. Definition of done. DEC-058, Context and `links`. It does not say that it puts off part of a signed change, and does not link PRD-002, which it names. Evidence: DEC-002-C1 says "the outfitter's office chooses, departure by departure, whether a busy time closes it". Fix: quote DEC-002-C1 in Context, say the office's choice waits for release 2, and link PRD-002.
8. Minor. Definition of done. RISK-002 register order. R7 (medium, high) sits below R5 and R6 (low, high). Rule in `scales.md`: "High impact with no control first, then by impact, then by likelihood." Fix: move R7's row above R5 and keep its number.

## Unverifiable
- None that lowers the grade. Sam Rivera's quote is its own record and reads the same in both files.

## Assumptions to state
- A winter baseline (30 November to 21 February) is a fair measure for a pilot in May and June.
- All 50 invited guides accept and connect.
- The one engineer is free from late March.

## Contract
- Baseline: 0 figures wrong or untraced; 62 labelled claims (39 evidence, 21 inference, 2 assumption); 7 of 10 rubric rows pass.
- Trade-off: the cheapest fix is a lower confidence, one row, one short impact list and one line on tentative times. PRD-002 has eight words to spare, so the tentative line needs a cut elsewhere.
- Confidence: high. Every cited source was read; a reason on file for dropping DEC-008's count would change finding 1.
- Check date: 2027-03-09, the re-grade after the fixes.

GRADE: fail LIGHT: red

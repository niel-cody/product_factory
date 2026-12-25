---
id: RUN-2026-12-20-8-grade
type: run
title: Grade for PRD-001-grill at station grill and 18 more
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001-grill, PRD-001, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019]
sources: [prds/PRD-001-grill.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-003-outfitter-feed-roles.md, decisions/DEC-004-undecided-departures-close.md, decisions/DEC-005-company-feed-per-guide.md, decisions/DEC-006-no-read-before-office-list.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-009-pilot-starts-by-12-may.md, decisions/DEC-010-guide-leaves-outfitter.md, decisions/DEC-011-broken-company-feed-notice.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-013-departure-end.md, decisions/DEC-014-departed-guide-departures-close.md, decisions/DEC-015-who-records-a-leaver.md, decisions/DEC-016-untied-company-feed.md, decisions/DEC-017-office-names-the-guide.md, decisions/DEC-018-guide-closes-by-hand.md, decisions/DEC-019-zone-less-busy-times.md, record/track-record.md, decisions/DEC-002-guide-calendar-sync-verdict.md, context/glossary.md, context/strategy.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-7/pending-changes.md, factory/runs/RUN-2026-12-20-8/pending-changes.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001-grill at station grill and 18 more

## Inputs
- Output: `prds/PRD-001-grill.md`, `prds/PRD-001-guide-calendar-sync.md`, `decisions/DEC-003-*` to `decisions/DEC-019-*`, and their rows in `record/track-record.md`, as they stand after Sam Rivera's edits in RUN-2026-12-20-8.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: skills/grill-me/SKILL.md, with `references/grill-record.md` (record, root decision and superseded shapes) and `references/gap-lenses.md`
- Sources read: DEC-002; context/glossary.md; context/strategy.md; signals/2026-11-18-guide-interviews.md, 2026-11-30-booking-funnel.csv and 2026-12-14-double-booking-cause-review.md; the grill transcripts of RUN-2026-12-20-6 and RUN-2026-12-20-7; `pending-changes.md` in RUN-2026-12-20-6, -7 and -8; the station's line in factory/line.yaml; factory/reversibility.yaml; the owner field of .factory/config.yaml.
- Destination: the next action is the model station (`domain-model`, a draft in `models/`), class `write-workspace-draft`, Green. PRD-001 stays in-review until Sam Rivera approves it again, which is his act.
- Plan: about 130 numbers, 137 evidence claims, 19 files' links and sources; passes run in sequence by one grader. Quotes checked by script against every allowed source; unlabelled lines listed with `check-workspace.mjs --unlabelled` for the record, the PRD and all 17 decision files.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | 7 branches walked, 0 open; G1 to G17 each traced to a PRD-001 decision and the rule, row, scope or order line that carries it |
| Definition of done | pass | Every item met; two (contradiction asked next, C1 shown at G2) only by the record's disclosure, finding 3. Gap lenses: rules 1 to 13, rows 1 to 10 and D1 to D17 walked over seven passes; the RUN-2026-12-20-8 edits add markers and reasoning only, no rule or behaviour |
| Numbers | pass | about 130 traced, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 18, L2 47, L3 72, L4 0, L5 0, L6 0; unsupported 0 |
| Labels | pass | evidence share stated 0.55 for PRD-001, recomputed 70 of 128 = 0.547; all 17 decision shares recomputed and equal to frontmatter (0.30 to 0.50); the record carries no share |
| Contract | pass | every decision file has baseline, trade-off, confidence and check date; two minors on placement and track record notes (findings 1 and 2) |
| Frontmatter | pass | record `type: grill`, `id: PRD-001-grill`, links PRD-001; DEC-010 `status: superseded` with DEC-014 linked; owner Sam Rivera matches config |
| Links | pass | every id in links exists; every source path exists |
| Voice | pass | no em dash, no banned word, sentence case headings |
| Destination | pass | no personal data beyond the workspace owner; nothing Amber or Red set to run without a person |

## Findings
1. Minor. Contract. `prds/PRD-001-grill.md`, Confirmation (line 105) and Sharpest remaining risk (line 108). The record's last line is the Sharpest remaining risk paragraph, not the person's confirmation. Evidence: change 119 in `factory/runs/RUN-2026-12-20-8/pending-changes.md` sets the confirmation as "the last line", filled "only after you confirm the whole record, last of all"; the confirmation is the last line of its section, and the risk section follows it. The substance holds: the same file (lines 534 to 546) shows the confirmation came after change 122, the last change, and Sam Rivera's words cover "every change from 98 to 122". Fix: move the Confirmation section below Sharpest remaining risk, show the move to Sam Rivera, and record his confirmation again as the record's last line.
2. Minor. Contract. `record/track-record.md`, the replaced rows. The output contract says a changed call gets a new row "and the earlier row's note names the run that replaced it". Four rows were replaced and their notes do not say so: DEC-010 at 0.5 (RUN-2026-12-20-6, replaced in -7), DEC-010 "Amended" (RUN-2026-12-20-7, its call now in DEC-014 since -8, while DEC-010 reads as decided at G9), DEC-011 at 0.5 (RUN-2026-12-20-6, replaced in -7), DEC-014 with check date 2027-06-30 (RUN-2026-12-20-7, replaced in -8 with 2027-02-26). The RUN-2026-12-20-8 sweep left them as "appended and never changed", but the contract allows the note. Read back on its check date, DEC-010's open "Amended" row meets a file that no longer holds that call. Fix: add the replacing run, and for DEC-010 "superseded by DEC-014", to those four notes; leave call, confidence and check date as called.
3. Minor. Definition of done. Record, edit note lines 25 and 26. G3's clash with G2 was asked at G5, after G4, not as the next question; G2 showed DEC-002 criterion 4 and C7 but not C1. Both are disclosed, and Sam Rivera kept the disclosure (RUN-2026-12-20-8 edit 4). A session cannot be re-asked, so nothing in the output can fix it. Fix: none to the output; carry it as skill feedback for grill-me's ordering and change line steps.

## Unverifiable
- RUN-2026-12-20-8 pending-changes: what Sam Rivera was shown just before his final confirmation ("the changes line and the Confirmation section as they then stand") is described, not reproduced; the record's changes line ends "; 101, 104 and 106 not made, as 101B to 110B replace them", which no before and after shows. His confirmation says he read the record as it stands, so it is taken as covering that tail.
- Changes 1 to 97: checked by their recorded yes lines and by matching each shown "after" line to the PRD; lines a later change rewrote were matched to that later change, not diffed one by one.
- Sam Rivera's answers are as the transcripts and pending-changes files record them; there is no independent recording.

## Assumptions to state
- Sam Rivera approves PRD-001 again before any station treats it as approved; it is in-review, graded fail, red until then.
- The two pilot outfitters answer Q10 by 2027-02-26; DEC-003, DEC-005, DEC-011 and DEC-014 to DEC-018 all sit at 0.4 on it.
- Nothing in the record changed after the final confirmation; the files carry no timestamp finer than the day.
- The grill record's "evidence share ... now 0.55" refers to PRD-001's share, since a grill record carries none.

## Contract
- Baseline: about 130 numbers (130 traced, 0 wrong, 0 untraced); 137 evidence claims (L1 18, L2 47, L3 72, 0 unsupported) beside 156 inferences and 11 assumptions; 18 evidence shares checked (PRD-001 and 17 decision files); 10 of 10 rubric rows pass, with three minors.
- Trade-off: none needed for the pass. Fixing findings 1 and 2 costs one more before and after for Sam Rivera and four track record notes.
- Confidence: high. Every RUN-2026-12-20-8 change was checked line by line against the files, every quote matched its source, every share and confidence pair recomputed; it would drop if the final confirmation turned out to precede a change, or if a change 1 to 97 was applied wider than shown.
- Check date: 2027-01-19, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green

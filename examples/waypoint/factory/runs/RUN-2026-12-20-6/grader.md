---
id: RUN-2026-12-20-6-grade
type: run
title: Grade for PRD-001-grill and 11 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001-grill, PRD-001, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012]
sources: [prds/PRD-001-grill.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-003-outfitter-feed-roles.md, decisions/DEC-004-undecided-departures-close.md, decisions/DEC-005-company-feed-per-guide.md, decisions/DEC-006-no-read-before-office-list.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-009-pilot-starts-by-12-may.md, decisions/DEC-010-guide-leaves-outfitter.md, decisions/DEC-011-broken-company-feed-notice.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001-grill and 11 more at station grill

## Inputs
- Output: `prds/PRD-001-grill.md` (the grill record), the amended `prds/PRD-001-guide-calendar-sync.md`, and `decisions/DEC-003` to `DEC-012`.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: skills/grill-me/SKILL.md, with `references/grill-record.md` and `references/gap-lenses.md`
- Sources read: DEC-002; the run's `grill-transcript.md` and `pending-changes.md`; the six signals the PRD cites; strategy, glossary, segments and the PER-009 file in `context/`; `factory/runs/RUN-2026-12-02-1/calibration.md`; `factory/line.yaml` (grill entry) and `factory/reversibility.yaml`.
- Destination: the next station's draft (`model`, then `prototype` and `stories`), class `write-workspace-draft`, Green; the caller's copy of this grade into PRD-001's `graded` and `light` is `amend-approved-artifact`, Amber.
- Plan: about 95 numbers, 217 labelled claims (106 evidence, 103 inference, 8 assumption), 36 link ids and every source path; passes run in sequence by one grader, sections checked one by one against their sources.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Seven branches walked, none open; every answer G1 to G11, and Sam Rivera's two process asks, sits in the PRD body and Decisions |
| Definition of done | fail | Changes 44 to 56 to an approved PRD saved unseen; rule 11 and D9 to D11 not walked through the lenses; DEC-010 and DEC-011 confidence above parts they rest on; D1 has no root decision file |
| Numbers | pass | about 95 traced, 0 wrong, 0 untraced |
| Claims | fail | by level: L1 8, L2 43, L3 53, L4 0, L5 2, L6 0; unsupported 0; one [E] line says more than its source (minor) |
| Labels | fail | evidence share stated 0.61, recomputed 69 of 114 = 0.61 (PRD); DEC-003 to DEC-012 all match (0.45, 0.33, 0.30, 0.33, 0.33, 0.33, 0.45, 0.36, 0.40, 0.40); one [E: Sam Rivera] line not quoted (minor) |
| Contract | fail | DEC-010 and DEC-011 give a confidence above DEC-003 and DEC-005, which they rest on |
| Frontmatter | pass | |
| Links | pass | every link id and source path exists |
| Voice | pass | no em dashes, banned words or title-case headings |
| Destination | pass | no named party's figures or contact details; nothing Amber or Red is set to run without a person |

## Findings
1. Major. Definition of done ("An approved PRD was changed only after the person saw and accepted each change"). Grill record, Changes made to the PRD; `pending-changes.md`, From G8 to From G10 and G11. Changes 44 to 56 were written into approved PRD-001 before Sam Rivera saw any before and after, on an advance yes. The record's own line says each change was "shown before and after and applied on Sam Rivera's yes, G8 to G11 on his advance yes", which cannot both hold. For G10 and G11 the transcript, which says it holds "Every turn, word for word", gives no words of his: "they are applied on his advance yes, as long as they say only what he said". `pending-changes.md` gives a different quoted fragment ("their edits on my advance yes, as long as they say only that") that the transcript does not hold. The three RUN-2026-12-20-5 minor fixes in the PRD change log ("fixed at Sam Rivera's word as the grill's first edits") have no before, after or yes in either file, and the record's change list leaves them out. Evidence: Sam Rivera at G1, "keep it approved and show me each grill edit before and after"; `grill-record.md`, "each is shown to the person as a before and after pair and saved only once they say yes". Fix: show Sam Rivera changes 44 to 56 and the three minor fixes as before and after pairs, record his yes word for word in the transcript, and list the three fixes in the record.
2. Major. Definition of done ("every rule was walked through the gap lenses"). Grill record, header edit note; transcript, Gap lens walk and G9 to G11. The lens table covers rules 1 to 10 and the seven rows of who may change it and was written before G9. Rule 11 (new at G9) and the behaviour decisions D9, D10 and D11 were each asked under one lens only, yet the edit note says rule 11 "was walked through the lenses as it was asked". Lenses that fit and are unanswered: knock-on effects, rule 11 (departures that still name a departed guide reopen at the next read and can sell seats before the office reassigns them); who and where, rule 11 (who makes a guide leave, set against row 2's refusal "Anyone else trying, the office included", and no row of who may change it for it); who and where, D10 (the guide's message says they can close a departure by hand, but row 3 gives the per-departure choice to the office alone); edges, D10 with rule 11 (a company feed untied from any guide breaks: who is told). Evidence: `gap-lenses.md`, "All rules and all behaviour decisions have been through the lenses". Fix: walk rule 11 and D9 to D11 through all five lenses, ask what fits, log the walk in the record's edit note.
3. Major. Contract and Definition of done ("No confidence for a whole bet is higher than the confidence of a part it depends on"). DEC-010 and DEC-011, Output contract; their track record rows. Both say medium (0.5). DEC-011 rests on row 6 of who may change it ("Only the office can connect or remove the company feed", carried by DEC-003 at 0.4) and on "the guide it is tied to" (DEC-005, 0.4). DEC-010 unties "any company feed tied to them" (DEC-005, 0.4) and removes the guide's own feed (DEC-003, 0.4). The grill record itself caps "the outfitter design" at 0.4, "no higher than Q10, DEC-003 and DEC-005". Fix: set DEC-010 and DEC-011 to 0.4 or say why the parts do not bear on them, and add new dated track record rows rather than editing the old ones.
4. Major. Definition of done (record shape) via `grill-record.md`, Root decisions. PRD-001 D1 has no decision file. A root decision is "one that other decisions rest on": D7 cites D1 in its Why ("travel is the guide's to block (PRD-001 D1)"), and the transcript at G11 says D11 "fixes D1's departure end and D7's all-day times to real moments". D1 also sets a read-back (overruns counted in support's pilot record). Evidence: PRD-001 D7; transcript G11 outcome. Fix: write `decisions/DEC-013` for D1 with its output contract and a track record row, and link it from D1.
5. Minor. Labels. PRD-001 D8, Why. "Engineering gives Q3's estimate by 5 March 2027, a week after the reach line. [E: Sam Rivera, 2026-12-20]" is a paraphrase about another team's future delivery, not quoted as "Sam Rivera answered: ...". Evidence: `artifact-frontmatter.md`, a person's answer is quoted word for word and backs only a first-hand fact about their own work. Fix: quote his answer ("I'll put that date on Q3") as his decision on Q3's date, or label the delivery date [A].
6. Minor. Claims. PRD-001 D2, Why. "freelance guides keep a personal calendar because they work for other outfitters too" generalises from one outfitter. Evidence: the interviews say "Each guide also keeps a personal calendar, because they are freelance" of Priya N.'s outfitter only; DEC-003 and Risks rightly say "At one outfitter". Fix: "At one outfitter, each freelance guide keeps a personal calendar ...".
7. Minor. Definition of done ("each as the question after the answer that caused it"). Transcript G3 and G5. G3's answer (list shown "When the office first connects the feed") clashes with G2's (a guide connects their own calendar first); the transcript notes it after G3 but asks it at G5, after G4. Fix: note the order slip in the record.
8. Minor. Definition of done (change lines shown). Transcript G2. G2 settles who makes the per-departure choice, which DEC-002-C1 decides ("the outfitter's office chooses, departure by departure"), but shows only criterion 4 in part and C7; DEC-003, written from G2, quotes C1 as its context. Fix: note in the record that G2 did not show C1.
9. Minor. Record, Questions. Outcomes are labelled unevenly: G3 (an addition) and G2 (a deferral) are "taken" while G6 and G7 (an addition each) and G4 (a deferral) are "adapted". Evidence: transcript outcomes for G2 to G7. Fix: one rule for additions and deferrals across all rows.
10. Minor. Definition of done ("The person confirmed the record"). Record header. Sam Rivera confirmed "the grill record's table, G1 to G11", not the Decisions reached, Deferred, Assumptions or Sharpest remaining risk. Fix: ask him to confirm the whole record.
11. Minor. PRD-001 Q8. Owner reads "Sam Rivera, at the grill", but the grill carried Q8 without asking it, so the route is spent while the date (2027-01-15) stands. Fix: name the new route in the owner cell.
12. Minor. DEC-003 to DEC-012, Options. Each table has two columns, the option and what it gives up; `grill-record.md` sets "the option, what it means, what it gives up". Fix: split the meaning into its own column, or note the merge.

## Unverifiable
- PRD-001 change log, the line dated with RUN-2026-12-20-5's three minor fixes: "at Sam Rivera's word" may be recorded in a file the grader may not read; neither readable test-result file holds it.

## Assumptions to state
- The engineering estimate lands on 5 March 2027 and build starts at once: 68 days to 12 May, not the 75 from the reach line.
- The data protection answer (Q2) leaves rules 1, 7 and 11 as written.
- Both pilot outfitters are named before 26 February 2027, so Q10 can be asked in time.
- Feeds carry a tentative status and a time zone in a form the read can use (D7, D11).
- Waypoint can tell when a guide leaves an outfitter account, so rule 11 can fire.
- "Two working days" in rule 10 uses a working calendar someone has set.

## Contract
- Baseline: about 95 numbers (95 traced, 0 wrong, 0 untraced); 217 claims (106 evidence: 8 at level 1, 43 at level 2, 53 at level 3, 2 at level 5; 103 inference, 8 assumption; 0 unsupported); 6 of 10 rubric rows pass.
- Trade-off: the cheapest fix is a short session with Sam Rivera to see changes 44 to 56 and walk rule 11 and D9 to D11; it may add a rule or a row of who may change it, and reopens the record's "0 open" header until done.
- Confidence: high. Every finding rests on a file I read in full or a line I quoted from it; it would fall if `pending-changes.md` or the transcript are not the full record of his answers.
- Check date: 2026-12-21, the re-grade after the doer's fixes.

GRADE: fail LIGHT: red

---
id: RUN-2026-12-22-7-grade
type: run
title: Grade for DEC-023 and 1 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [DEC-023, DEC-030]
sources: [decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-030-count-every-late-checkout.md, factory/line.yaml, factory/reversibility.yaml, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-013-departure-end.md, decisions/DEC-019-zone-less-busy-times.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-034-checkout-completes-at-an-edits-close.md, decisions/DEC-035-late-booking-shown-on-the-office-list.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md, factory/runs/RUN-2026-12-20-25/sam-review.md, factory/runs/RUN-2026-12-20-25/sam-review-2.md, factory/runs/RUN-2026-12-21-11/sam-round-7.md, factory/runs/RUN-2026-12-21-11/sam-review.md, factory/runs/RUN-2026-12-21-11/sam-review-3.md, factory/runs/RUN-2026-12-21-15/drafts.md, factory/runs/RUN-2026-12-21-15/sam-round-1.md, factory/runs/RUN-2026-12-21-15/sam-review.md, factory/runs/RUN-2026-12-22-3/drafts.md, factory/runs/RUN-2026-12-22-3/sam-round-1.md, factory/runs/RUN-2026-12-22-3/sam-review.md, factory/runs/RUN-2026-12-22-3/sam-review-2.md, factory/runs/RUN-2026-12-21-12/grader.md, factory/runs/RUN-2026-12-22-1/grader.md, factory/runs/RUN-2026-12-22-4/grader.md, record/track-record.md]
updated: 2026-12-22
graded: none
light: green
---

# Grade for DEC-023 and 1 more at station grill

## Inputs
- Output: two root decisions of grill sessions on PRD-001, made by grill-me: `decisions/DEC-023-overlap-judged-again-on-edit.md` (G20) and `decisions/DEC-030-count-every-late-checkout.md` (G28), as they stand in the working tree. Graded as one set of 2. Both passed in RUN-2026-12-21-12 and changed since, in grill session 4 (S4-40, S4-42 in RUN-2026-12-21-15) and in RUN-2026-12-22-3 (RG-52, RG-53), so they are graded again.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: `skills/grill-me/SKILL.md`, with the root decision shape in `skills/grill-me/references/grill-record.md` ("Root decisions and their files").
- Sources read: every path in each file's `sources` and `[E: ...]` labels, in full or at the line cited; PRD-001's rules 2, 4, 11 and 14, Dependencies, Order, Q3 and Q12, and D20, D28 and D33 to D35; the grill record's session headers and the G20, G28, G34 and G35 rows, and the item 29 and item 68 lines; the glossary's Double-booking and Clash rows; DEC-002-C1 and C9; the confidence lines of DEC-007, DEC-012, DEC-013, DEC-019, DEC-024, DEC-034 and DEC-035, each a part one of the two rests on; G20 and G28 in the session 2 transcript and `questions.md`; Sam Rivera's answers behind each change log line: `sam-review.md` and `sam-review-2.md` in RUN-2026-12-20-25, `sam-round-7.md`, `sam-review.md` and `sam-review-3.md` in RUN-2026-12-21-11, `sam-round-1.md` and `sam-review.md` in RUN-2026-12-21-15 with S4-40 and S4-42 in its `drafts.md`, `sam-round-1.md` and `sam-review.md` in RUN-2026-12-22-3 and `sam-review-2.md` at RG-60, with RG-52, RG-53 and RG-60 in its `drafts.md`; the grades in RUN-2026-12-21-12, RUN-2026-12-22-1 and RUN-2026-12-22-4, for the fault classes. Not read, by rule: `input.md`, `outputs.md` and `audit.md` in any run folder.
- Destination: the next action after a pass is linking these decisions from PRD-001 (item 29 of the grill record), `amend-approved-artifact`, Amber in `factory/reversibility.yaml`, with no promotion, on Sam Rivera's yes.
- Plan: 32 figures (9 confidences, 2 evidence shares, 20 dates, 1 count); 22 labels (9 evidence, 10 inference, 3 assumption) and 2 evidence shares; 12 linked ids, 10 source paths and 6 paths cited in the body; 2 quotes of Sam Rivera, each checked word for word against the session 2 transcript, and 5 quotes of other files. Each class from the three earlier grades swept across both files, the `--movers` lead judged, and every change log line checked against the answer it names. `node scripts/check-workspace.mjs examples/waypoint --unlabelled <both> --hedges <both> --movers <both> --stale <both>` run. Passes run in sequence.

## Changes since the last pass
| Change | Now |
|---|---|
| DEC-023, S4-40 (G34): the trade-off says a checkout under way at an edit's close completes and is a clash; DEC-034 joins `links`; evidence 0.4 to 0.36 | Holds. PRD-001 rule 4 and D34 say so; the hand close keeps its `[A]`. Share recounted: 4 evidence, 6 inference, 1 assumption, 4 of 11, 0.36 |
| DEC-030, S4-42 (G34, G35): the Decision adds a booking completed after a leaving's close as a clash and an edit's close to the count; DEC-034 and DEC-035 join `links` | The Decision holds against D28, D34, D35, rule 11 and the Clash row. Share unchanged: 5 evidence, 4 inference, 2 assumption, 5 of 11, 0.45. The Confidence cell was not brought along (finding 1) |
| Both, RG-52 and RG-53: the session 4 change log line reads as applied, with a new 2026-12-22 line | Holds. Both session 4 lines read "RUN-2026-12-21-15, on Sam Rivera's yes", and S4-40 and S4-42 were each "Yes."; RG-52 and RG-53 were each "Yes. S4-4n was "Yes."" |

## Classes swept
Each class from RUN-2026-12-21-12, RUN-2026-12-22-1 and RUN-2026-12-22-4, swept across both files:
- **Confidence above a part it rests on.** None. DEC-023 at 0.5 against DEC-012 0.5, DEC-019 0.5, DEC-013 0.6 and Q3 0.5. DEC-030 at 0.4 against Q12 0.4, DEC-024 0.4, DEC-034 0.4, DEC-035 0.4 and DEC-007 0.6. Each figure read in the part's own file; each status line matches its Confidence cell.
- **A mover that claims a raise past what caps it.** One file (finding 1). `--movers` lists DEC-030: "may raise past DEC-024 (0.4), DEC-035 (0.4), DEC-034 (0.4)". Judged a finding: DEC-024 is held by DEC-014 (0.4) and DEC-035 by DEC-025 (0.4), and Q12's answer raises neither. DEC-023's mover only lowers it.
- **A Confidence cell that does not name every decision it rests on.** Both files (findings 1 and 2).
- **Confidence with no word on what would move it.** None. Both cells name one.
- **Check date that cannot show its case.** None. DEC-023 reads Q3, which asks what judging overlap again on an edit costs (PRD-001 D20), at 2027-03-05, Q3's date. DEC-030 reads the booking records' count against support's mid-checkout double-bookings at 2027-06-30, with Q12 asking whether the records keep each close (`[A]` in the trade-off); it reads the read's close only, which matches support's D6 mark, and DEC-034's check date reads the edit's close.
- **"To be carried" left as pending.** None. `--stale` lists no line; the phrase stays only in the dated written lines.
- **A frequency or size word with no backing.** None. `--hedges` lists no line.
- **An assumption with no `[A]`.** None. DEC-023's hand-close sentence and DEC-030's option B and trade-off carry `[A]`.
- **A claim with no label, a cell's every sentence included.** None. `--unlabelled` lists only the two Decision paragraphs, who-decided lines, status lines and check date cells, which state the call or what is read. DEC-023's trade-off opens with an unlabelled sentence that restates what rule 2, rule 14 and D33 do with an edit's close, each cited by number; a rule needs no label (`standards/output-contract.md`), as RUN-2026-12-21-12 read the same sentence and RUN-2026-12-22-4 read DEC-024's opening one. Each Confidence cell's first sentence is the figure and its caps, with the mover after it under `[I]`.
- **A source described as it stood before a later session changed it.** None. Rule 2's opening sentence, DEC-002-C1 and C9, DEC-007's count in support's record and the glossary's Double-booking row each read as quoted today; both baselines name "Before G20" and "Before G28" and quote `questions.md`, which holds the before text.
- **A cited file the frontmatter names nowhere.** None. DEC-023 cites DEC-034 by path and DEC-030 cites DEC-024, DEC-034 and DEC-035, each in `links`, as RUN-2026-12-22-1 finding 10 accepted; every `[E: path]` is in `sources`.
- **A change log line not true as the file stands, or a yes named for a change.** None. DEC-023: R7-6 and R7-11 "Yes." (RUN-2026-12-21-11 `sam-review.md`), R9-7 "Yes." (`sam-review-3.md`), S4-40 "Yes.", RG-52 "Yes.". DEC-030: R7-23 and R7-24 "Yes.", S4-42 "Yes.", RG-53 "Yes."; the Q12 line says "as Sam Rivera decided", which point 4 of RUN-2026-12-20-25 `sam-review-2.md` holds; the first-two-sentences line names a change "in Sam Rivera's words", which `sam-review.md` in RUN-2026-12-20-25 holds word for word, and the session 4 line records what G35 added to the first of them.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | No open branches: session 2 reads "15 walked, 0 open" and session 4 "23 walked, none open". G20 is in PRD-001 D20 and rule 2; G28 in D28, Dependencies and the glossary's Clash row; G34 in D34 and rule 4; G35 in D35 and rule 11. Each file's G number, lens and D number match the grill record |
| Definition of done | pass | Each question carried a recommendation and real options (G20, G28 in the transcript); floors shown (DEC-002-C1 at G20, C9 at G28); no confidence above a part it rests on; Sam Rivera confirmed sessions 2 and 4 after the last change. Root decision shape met in both: Decision with who, when, G number, lens and where the PRD carries it, then a status line; Context; Options; The choice; Output contract; Change log. Track record rows for DEC-021 to DEC-032 wait on item 68, which Sam Rivera holds, so they are not counted against the set, as RUN-2026-12-21-12 read it; no call, figure or check date moved since, so no new row is due |
| Numbers | pass | 32 traced, 0 wrong, 0 untraced. Confidences match their own files; 2027-03-05 is Q3's date, 2027-02-26 Q12's, 2027-06-30 the week-six read (Order 4, D8); "counts once" matches rule 14's first count; shares 4 of 11 (0.36) and 5 of 11 (0.45) |
| Claims | pass | By level: L1 0, L2 3, L3 2, L4 0, L5 0, L6 4; unsupported 0. The L6 lines claim what in-review PRD-001, the in-review glossary or `questions.md` says, and each says it. Both quotes of Sam Rivera ("A.", "B.") match the transcript word for word; DEC-002-C1, C9, rule 2's opening and both baselines match word for word |
| Labels | pass | Evidence share stated and recomputed match in both (0.36, 0.45); every claim sentence carries a label |
| Contract | fail | Both have baseline, trade-off, confidence with its mover, and a check date naming what is read. DEC-030's mover claims a raise past what caps it and its cell omits two parts; DEC-023's cell omits one part (findings 1 and 2) |
| Frontmatter | pass | type decision, station grill, owner Sam Rivera, status draft, graded none, links to PRD-001 and DEC-002 in both; every `[E: path]` in `sources`; titles 58 and 60 characters; updated 2026-12-22 |
| Links | pass | All 12 linked ids, 10 source paths and 6 body paths exist |
| Voice | pass | No em dashes, no banned words, no US spellings, headings in sentence case, no pronoun for Sam Rivera |
| Destination | pass | The links from PRD-001 wait on this grade and on Sam Rivera's yes (item 29); nothing Amber or Red is set to run without a person. No contact details or named customer figures |

Workspace check: `node scripts/check-workspace.mjs examples/waypoint --unlabelled <both> --hedges <both> --movers <both> --stale <both>` passes the workspace; lists one mover line (DEC-030, finding 1), no hedge and no stale line; and lists 8 unlabelled lines, each a Decision paragraph, a who-decided line, a status line or a check date cell, none a claim that needs a label.

## Findings
1. Minor. Contract, confidence. DEC-030, Output contract, Confidence: "Low (0.4), no higher than PRD-001 Q12 (0.4), ... or DEC-024 (0.4), whose held-seat clash its Decision carries; DEC-007's own reason holds at 0.6. Q12's answer by 2027-02-26 would raise it, or, if the records must be built first, leave it until they are. [I]" Two faults of the one rule. It says Q12's answer would raise it, but DEC-024 (0.4), the cap the cell names, is held by DEC-014 (0.4) and moves on what guides say about holding seats, which Q12 does not ask. And since session 4 the Decision also carries DEC-035's late-booking clash and DEC-034's edit close (each 0.4), which the cell does not name; DEC-035 is held by DEC-025 (0.4), which Q12 cannot raise either. Evidence: grill-me step 8, "a decision already at the confidence of what it rests on can rise no higher than that allows; the cell names every decision it rests on, so the cap shows"; DEC-024's cell, "no higher than DEC-014 (0.4)"; DEC-035's cell, "raise it no higher than DEC-025 allows"; RG-60 in RUN-2026-12-22-3 `drafts.md`, "DEC-030 is held by Q12 and DEC-024", which fixed DEC-034's mover on Sam Rivera's yes (`sam-review-2.md`) but left DEC-030's. Fix: name DEC-034 and DEC-035 (each 0.4) beside DEC-024, and say Q12's answer "would lower it, or raise it no higher than DEC-024, DEC-034 and DEC-035 allow". No figure or label moves.
2. Minor. Contract, confidence. DEC-023, Output contract, Confidence: "Medium (0.5), no higher than DEC-012 and DEC-019 (each 0.5), whose way of judging overlap it applies at the edit." It does not name DEC-013 (0.6), which it links and whose span, a start time plus the trip's length, an edit to the start or the length changes. Evidence: grill-me step 8, "the cell names every decision it rests on"; G20 in the session 2 transcript sets PRD-001 D1 (DEC-013) beside the question; RUN-2026-12-21-12 checked DEC-023 against DEC-013 (0.6) as a part it rests on; DEC-024, DEC-030 and DEC-034 each name the 0.6 part they rest on. DEC-013 cannot cap 0.5, so the figure stands. Fix: add "DEC-013's span (0.6) holds above it" to the cell.

Set rule: 0 blockers, 0 majors and 2 minors across 2 outputs, one in each. No file has five, and 2 is not more than the 2 outputs, so the set passes.

## Unverifiable
- "No question was asked that a source settled": the transcript's lines on what the sources settle were read at G20 and G28, not re-derived.
- `input.md`, `outputs.md` and `audit.md` in any run folder: never read, by the grader's rule.

## Assumptions to state
- Q12 is answered by 2027-02-26 in time to build a record of when a read, an edit or a leaving closed each departure before the pilot (DEC-030).
- DEC-030's trade-off names only a read's close; the edit's close its Decision now counts rests on the same records, which DEC-034's check date carries as `[A]`.
- DEC-030's check date reads checkouts completed after a read's close, to match support's D6 mark; the edit's close is read back only through DEC-034's check date.
- The engineering estimate under Q3 comes by 2027-03-05 and prices judging overlap on an edit separately from the read (DEC-023).
- The pilot starts by 12 May 2027, so the week-six read due by 30 June 2027 happens (DEC-030).
- Item 68's rows for DEC-023 and DEC-030 go into the track record as Sam Rivera approved them, DEC-030's at low (0.4).

## Contract
- Baseline: 32 figures traced, 0 wrong, 0 untraced; 9 evidence claims (L2 3, L3 2, L6 4; 0 unsupported), 2 of them quotes of Sam Rivera checked word for word; evidence shares 2 of 2 match their labels; every change log line matched to the answer it names; 12 classes swept; 9 of 10 rubric rows pass, the tenth on minors alone.
- Trade-off: none needed for the grade. The two minors are short edits to two Confidence cells; each changes a file Sam Rivera approved, so each goes before Sam Rivera before and after, and neither need hold the links from PRD-001.
- Confidence: high. Every quote, figure, confidence pair, "Carried in" place and change log line was checked against the file it names, read in full or at the line cited, and the workspace check agrees. A part either decision rests on that names a further cap would add a finding, not remove one.
- Check date: 2027-01-21, 30 days on, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: amber

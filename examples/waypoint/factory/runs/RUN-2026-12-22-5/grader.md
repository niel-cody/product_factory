---
id: RUN-2026-12-22-5-grade
type: run
title: Grade for PRD-001 and 5 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, CTX-003, DEC-020, DEC-007, RISK-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-007-checkout-under-way-completes.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-22-2/grader.md, factory/runs/RUN-2026-12-21-13/grader.md, factory/runs/RUN-2026-12-22-3/sam-round-1.md, factory/runs/RUN-2026-12-22-3/sam-round-2.md, factory/runs/RUN-2026-12-22-3/sam-review.md, factory/runs/RUN-2026-12-22-3/sam-review-2.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-15/sam-review.md, factory/runs/RUN-2026-12-21-15/sam-review-2.md, factory/runs/RUN-2026-12-21-15/sam-review-3.md, factory/runs/RUN-2026-12-21-15/sam-round-2.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, factory/runs/RUN-2026-12-21-11/sam-review-4.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, decisions/DEC-014-departed-guide-departures-close.md, decisions/DEC-017-office-names-the-guide.md, decisions/DEC-021-qualification-check-on-naming.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-043-balance-after-a-leaving.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, models/MOD-001-departure-availability.md, context/strategy.md, context/product-brief.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-booking-funnel.csv, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-22
graded: none
light: green
---

# Grade for PRD-001 and 5 more at station grill

## Inputs
- Output: a regrade of six outputs as one set, as they stand in the working tree: `prds/PRD-001-guide-calendar-sync.md` (write-prd, amended by grill-me in sessions 2 to 4), `prds/PRD-001-grill.md` (sessions 1 to 4), `context/glossary.md` (CTX-003), `decisions/DEC-020-prd-001-story-rulings.md`, `decisions/DEC-007-checkout-under-way-completes.md` and `prds/RISK-001-guide-calendar-sync.md` (risk-register). What changed since the fail in RUN-2026-12-22-2 was read against that grade's account and Sam Rivera's answers in RUN-2026-12-22-3, items RG-1 to RG-63.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: skills/grill-me/SKILL.md, with `skills/grill-me/references/grill-record.md` for the record's shape; skills/write-prd/SKILL.md for PRD-001; skills/risk-register/SKILL.md and `skills/risk-register/references/register-format.md` for RISK-001.
- Sources read: RISK-001, the glossary, DEC-020, DEC-007 and grill sessions 2 to 4 in full; PRD-001 from the one line to the open questions, D34 to D49, D6, the change log lines of 21 and 22 December and Related; the RUN-2026-12-22-2 and RUN-2026-12-21-13 grades; Sam Rivera's answers in RUN-2026-12-22-3 (`sam-round-1.md`, `sam-round-2.md`, `sam-review.md`, `sam-review-2.md`); every quote of Sam Rivera dated 2026-12-21 or 2026-12-22 searched in the run files this grader may read; the confidence cells of DEC-014, DEC-017, DEC-021, DEC-025, DEC-043 and DEC-044; MOD-001's frontmatter; the funnel export, the support export, the strategy and the product brief for the figures in RISK-001's changed rows; the workspace check with `--unlabelled`, `--hedges`, `--movers` and `--stale` on the six files. Not read, by rule: `input.md`, `outputs.md` and `audit.md` in any run folder. DEC-021, DEC-024 and DEC-034 to DEC-047 were read as sources only, not graded, as another grader has them.
- Destination: on a pass, PRD-001 goes back to approved on Sam Rivera's yes, `amend-approved-artifact`, Amber in `factory/reversibility.yaml`, with no promotion.
- Plan: 38 numbers, 36 quotes of Sam Rivera dated 2026-12-21 or 2026-12-22 (the six confirmations of those dates included), the six findings of RUN-2026-12-22-2 and the three of RUN-2026-12-21-13, each class swept across all six files, plus the class Sam Rivera named in `sam-review.md` part 5 (a mover that claims a raise past what a decision rests on); passes run in sequence, as this pass has no sub-agents.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Sessions 1 to 4 each show 0 or none open. Session 4's header counts 23 branches, one per G row, G34 to G56. Each answer is in PRD-001: rules 4, 11, 15 and 17, rows 8 and 9, Order 4, Q2 and Q11 to Q15, D6 (G52) and D34 to D49. G42 is deferred to Q13, with an owner and a date. |
| Definition of done | pass | PRD-001's Risks links RISK-001 as its register (write-prd). RISK-001 names PRD-001 at in-review, updated 2026-12-22, with the controls in place (risk-register). Every change in RUN-2026-12-22-3 has its change log line, and each line is true as its file stands. The grill record's notes after the session 2 and session 4 confirmations change no confirmed line, on Sam Rivera's answer in `sam-review-2.md` part 3. |
| Numbers | pass | 38 traced, 0 wrong, 0 untraced. RISK-001: 230 of 8,337 (the funnel's last four weeks, 48 + 57 + 62 + 63 over 1,996 + 2,052 + 2,121 + 2,168), 2.8%, 3,420 checkout starts in the week of 23 November, six double-bookings and £440, 11 guides, 14 days, three working days, tickets 48335 (30 days after booking) and 48377 (10 days, nothing back, half as goodwill), about £160 (75% of £214), 25%, the band at 0.3 against R20 and R24, five high-impact rows on assumptions, three rows at 0.4 to 0.6, and 2027-06-11 from 12 May 2027. The grill's 23 branches and eight calls; the caps the two notes name (DEC-017, DEC-021, DEC-014 and DEC-043, each 0.4). |
| Claims | fail | By level: L1 2 (the funnel figures), L2 0, L3 38 (36 answers of Sam Rivera and two support tickets), L4 0, L5 0, L6 0; unsupported 0. One unlabelled line the workspace contradicts (finding 1). The 15 risk cells RUN-2026-12-22-3 rewrote say what holds with session 4's controls in place, and each matches PRD-001 and Sam Rivera's own words for R2, R22 and R26. |
| Labels | pass | Evidence shares recomputed, labels in backticks left out: PRD-001 106 of 215 = 0.493, 0.49; RISK-001 70 of 148 = 0.473, 0.47; DEC-020 41 of 45 = 0.91; the glossary 4 of 7 = 0.57; DEC-007 4 of 10 = 0.4. Each matches its frontmatter. D47's quote now carries its label; no other quote of Sam Rivera in the six files lacks one outside change log lines, which quote a yes by design. |
| Contract | pass | RISK-001's baseline names PRD-001 at updated 2026-12-22; its confidence line names the controls chosen for R38 to R40 and what R38 and R39 still wait on, and caps Q13's answer at R20 and R24. Session 4's risk at 0.4 sits no higher than Q14, Q15 and DEC-043. DEC-020's confidence names what would move it. |
| Frontmatter | pass | All six valid. PRD-001 at in-review, station grill, updated 2026-12-22, graded none, light amber, `sources` naming RISK-001. RISK-001 updated 2026-12-22. DEC-020 links DEC-031 and DEC-041. |
| Links | pass | The workspace check fails five gates, all expected: PRD-001-grill, PRD-001 and DEC-007 until this grade, and DEC-021 and DEC-024, which the other grader has. Every path the six files cite exists. |
| Voice | pass | No em dash, banned word or US spelling in the six files. No pronoun for Sam Rivera; "her" and "he" in PRD-001 appear only where the guide interviews give them. |
| Destination | pass | The next action waits for Sam Rivera. Nothing names a guide, a traveller or contact details. |

The workspace check, judged:
- `--stale` lists one line: the grill record's session 2 header, "PRD-001 at approved, updated 2026-12-21". Held by design, as the header of an earlier session.
- `--hedges` and `--movers` list nothing in the six files.
- `--unlabelled` lists 519 lines: rules, scope and non-scope lines, decisions, who and when lines, open questions, register rows, change log lines and the records' own entries, none a claim, apart from PRD-001's Related line on the model (finding 1).

The earlier findings, each checked:
- RUN-2026-12-22-2 finding 1: fixed. RISK-001's header and baseline name PRD-001 at updated 2026-12-22, and the confidence line names the controls Sam Rivera chose for R38 to R40, with R38 waiting in part on Q15 and R39 on Q2. Swept: `--stale` finds no other artifact named at an old date outside the held header.
- Finding 2: fixed. PRD-001's Risks names RISK-001 as its register, links it and keeps the four touch points and the review row RISK-001 carries as R9; What this PRD decides says the register was not built when Sam Rivera answered. Swept: no other line in the six files says the register is not built or that Risks stands in.
- Finding 3: fixed. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with session 4's controls in place, and the header says so. Swept: the risk cells of R5, R23, R24, R29 to R31, R33, R34, R36 and R37 still describe gaps no rule closes. R2's likelihood and R39's reasons are out of date, as `sam-review.md` part 4 says; the header holds them for the next review, as known and held.
- Finding 4: fixed. D47 reads "it goes in the same brief." [E: Sam Rivera, 2026-12-21], word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`, GS4-15.
- Findings 5 and 6: fixed. The glossary's and DEC-020's session 4 lines read as applied, on Sam Rivera's yes to S4-44 and S4-43. Swept: `--stale` finds no line still waiting on a yes.
- RUN-2026-12-21-13 findings 1 to 3 stay fixed: R3 reads "whose last read that worked"; R1 names rule 16 and the last row; F9 names the mark.
- The class Sam Rivera named: no mover in the six files claims a raise past a cap. RISK-001's confidence line caps Q13's answer at R20 and R24, and the answers it says would raise the band include the two that settle R20 and R24 (Q2, Q14). The notes after the session 2 and session 4 confirmations say that each risk's "settles it" claims too much, and name the caps: DEC-017 (0.4) for session 2, DEC-014 (0.4) for session 4, each as its decision file reads.

## Findings
1. Minor. Claims. PRD-001, Related, last line. It reads "Model and designs: not yet made", with no label. Evidence: `models/MOD-001-departure-availability.md` exists, at draft, links PRD-001 and cites it as a source; the grill record names MOD-001 in sessions 2 to 4, and its session 4 header sends INV-4 and INV-5 to the model station. The `--unlabelled` check lists the line. Fix: name MOD-001 in that line, linked as Related links the other files and marked at draft, with designs not yet made, with a change log line, shown to Sam Rivera with the move back to approved.

## Unverifiable
- 30 quotes of Sam Rivera dated 2026-12-20, in PRD-001, the grill record, DEC-020 and DEC-007, are in no run file this grader may read. Each matches the text at HEAD, which passing grades read, so this is not a finding.

## Assumptions to state
- The notes after the session 2 and session 4 confirmations are lines about the record, not changes to it, so neither session needs a new confirmation; Sam Rivera ruled so in `factory/runs/RUN-2026-12-22-3/sam-review-2.md`, part 3, but the record itself does not say who agreed the notes.
- Session 4's Changes made lists no item of RUN-2026-12-22-3. Those changes answer grades, not grill questions, and each is in PRD-001's change log.
- RISK-001's per-risk confidences for R38 (0.5) and R39 (0.6) rate the risk, not the control chosen, which is no higher than DEC-043 and DEC-044 (0.4); the track record says so, and the next review rates them again.
- DEC-007 keeps "the payment flow as it is" without G52's reading that the payout run sits outside it; Sam Rivera left DEC-007 as it is in `factory/runs/RUN-2026-12-21-15/sam-round-2.md`.
- RISK-001 cites DEC-034 to DEC-047 by path, but its `links` and `sources` do not name them; they wait on the other grader's pass, as item 29 does for PRD-001, and PRD-001's link to RISK-001 waits for this pass.
- Items 29 and 68, RISK-001's ratings, the story re-cuts, MOD-001's walk, Q13 to Q15 and the session 2 header are held as the brief and the files say.

## Contract
- Baseline: 38 numbers (38 traced, 0 wrong, 0 untraced); 36 quotes of Sam Rivera dated 2026-12-21 or 2026-12-22 match word for word; the six findings of RUN-2026-12-22-2 and the three of RUN-2026-12-21-13 fixed, each class swept across the six files; one minor; 9 of 10 rubric rows pass.
- Trade-off: none needed to pass. The one fix is a line in Related, which can ride with the amend-approved-artifact change that moves PRD-001 back to approved and adds RISK-001 to its `links`.
- Confidence: high. Each check rests on lines read in full beside PRD-001 as it now stands. PRD-001's D1 to D33 and session 1 were read only where a sweep reached them, since no item of RUN-2026-12-22-3 touched them; reading them in full could add a minor, not change the grade.
- Check date: 2027-01-21, 30 days on, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: amber

---
id: RUN-2026-12-20-22-grade
type: run
title: Grade for RISK-001 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [RISK-001]
sources: [prds/RISK-001-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-007-checkout-under-way-completes.md, context/strategy.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-30-booking-funnel.csv]
updated: 2026-12-20
graded: none
light: green
---

# Grade for RISK-001 at station prd

## Inputs
- Output: prds/RISK-001-guide-calendar-sync.md (about 5,000 words, one file)
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict" (station prd, where `risk-register` is the `also` skill, run because PRD-001 touches money and personal data)
- Definition of done: skills/risk-register/SKILL.md, with its references register-format.md, scales.md and lenses.md for shape and scales
- Sources read: every path in the register's `sources` field and every `[E: ...]` label (PRD-001 in full, the grill record, DEC-007, strategy, glossary, guide interviews, support export, cause review, booking funnel CSV); the five seat files the header names exist in `councils/seats/`; `verticals/` is empty, as the header says
- Destination: the workspace. Next actions: R1, R2 and R3 go to Sam Rivera to choose a control or accept the risk (default class, Amber); linking the register from approved PRD-001 is amend-approved-artifact (Amber); copying this grade into the draft's `graded` and `light` is write-workspace-draft (Green). The policy replies are sending actions (publish-or-send, Red) and are marked unsent
- Plan: 24 numbers, 64 labelled claims (24 evidence, 35 inference, 5 assumption), 23 links (14 ids, 9 source paths); passes run in sequence, because no sub-agents were available to this grader; the workspace check run on examples/waypoint

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | PRD-001, the subject, has Problem, Users, Goals and success metrics, Scope, Non-scope, Rules and Open questions, and links IDEA-002 and DEC-002; the also_if holds (money and personal data) |
| Definition of done | pass | All nine items met; see the list below |
| Numbers | pass | 24 traced, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 1, L2 11, L3 12, L4 0, L5 0, L6 0; unsupported 0; three minors (findings 1 to 3) |
| Labels | pass | evidence share stated 0.38, recomputed 24 of 64 = 0.375, 0.38 |
| Contract | pass | baseline, trade-off, confidence (register band low 0.35, no higher than R1) and check date all present |
| Frontmatter | pass | every required field present and valid; light amber, as the format sets while a high-impact risk has no control |
| Links | pass | all 14 ids and 9 source paths exist; the workspace check raises nothing on RISK-001 (its two failures are in MOD-001 and RUN-2026-12-20-23) |
| Voice | pass | no em dash, no banned word, headings in sentence case |
| Destination | pass | no named traveller, guide contact or private figure; Amber items wait for Sam Rivera; policy replies marked unsent |

Definition of done, item by item:
- Subject's version and controls in place: pass (PRD-001 at approved, updated 2026-12-20, graded pass; eight controls, each cited).
- Every flow cited, every kind found or ruled out: pass (F1 to F16 each cite a rule, decision or section; money, personal data, permission, promise and safety all found; payouts, commission, refunds, new roles and the safety call ruled out with where looked).
- Every risk names flow and section, passed the swap test, rated by a lens; cuts listed: pass (19 rows, each with a flow and section; each flow carries its lenses; nine cuts with reasons).
- Scales with evidence or judgement; control or "no control"; proposed control and cost; owner; review date: pass (every cell filled; ordering follows scales.md: high impact with no control, then high with a control, then by impact and likelihood).
- High-impact risks with no control queued Amber: pass (R1 to R3 under Waiting for a person, Sam Rivera, with dates; one track record row each).
- Uncovered risks called accepted risks: pass (output contract, trade-off).
- Policy replies draft only, marked unsent: pass.
- Subject unchanged; frontmatter valid; claims labelled; evidence matches; links resolve: pass (PRD-001 has no change in the working tree).
- House voice: pass.

## Findings
1. Minor. Claims. Header, third control, and R6 "Control today". "The guide is told (Rule 6)" is cited to Rule 6 for any broken feed. Evidence: PRD-001 Rule 6 tells the office and guide only when an outfitter's company feed cannot be read; the notice for every feed, after a delay Q3 sets, sits in Scope, When a feed breaks (R6's flow cell already names it). Fix: cite "Rule 6; Scope, When a feed breaks" in both places.
2. Minor. Claims. Policy replies, first reply. It is addressed to "a guide, or an outfitter's office" and says "you can disconnect it". Evidence: PRD-001, who may change it, row 2: anyone but the guide, the office included, who tries to remove a guide's own feed on an outfitter account is refused. Fix: say the guide can disconnect their own calendar, and the office only the company feed it connected.
3. Minor. Claims. Policy replies, first reply. "Waypoint follows your calendar so that a seat never sells on a time you've already given to someone else" promises what the register itself says the read cannot keep. Evidence: R4 (a checkout started before a read completes) and R6 (a broken feed misses busy times added since) in the same register; PRD-001 Rule 4 and Scope, When a feed breaks. Fix: "so that seats stop selling on times you've already given to someone else".

## Unverifiable
- Register rows: which lens rated each risk can be read only from the flow table's lens column; the lens returns are outside what the grader may read. Not counted as a finding: the output does not cite them.
- Header: the lenses ran in sequence in one context with the seat files read together first, which the register states. Whether that shaped any rating cannot be checked from the output.

## Assumptions to state
- The pilot stands in for "release" in the skill's rule that the register is reviewed 30 days after release, which sets 2027-06-11.
- The leadership seat files in the factory's `councils/seats/` apply to Waypoint, though the workspace holds none of its own.
- Sam Rivera owns every risk, including those whose proposed control is support's work (R4, R10, R16).
- PRD-001 will link RISK-001 through an Amber change; today PRD-001's Risks section still says the register "is not built".
- R12 is rated medium impact on the reading that the office is a right party to see a freelance guide's busy times, which waits on the adviser's answer (Q2); if not, the scale's "personal data exposed ... to the wrong person" makes it high.
- PRD-001 stays at the version reviewed (approved, 2026-12-20) until the first review date.

## Contract
- Baseline: 24 numbers (24 traced, 0 wrong, 0 untraced); 64 claims (24 evidence: 1 at level 1, 11 at level 2, 12 at level 3; 35 inference; 5 assumption; 0 unsupported); 10 of 10 rubric rows pass; 3 minors.
- Trade-off: none needed. The three minors take minutes and change no rating.
- Confidence: medium. Every number and evidence label traced to a file read in full, but the passes ran in sequence on a 5,000-word output, and lens independence cannot be checked; the lens returns would settle the second.
- Check date: 2027-01-19, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: amber

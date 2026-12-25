---
id: RUN-2026-12-20-23
type: run
title: PRD-001 at station model
status: draft
station: model
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, RUN-2026-12-20-23-audit]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, context/strategy.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2026-12-20
graded: fail
light: red
---

# PRD-001 at station model

## Asked
"Model PRD-001 before we design it.", Sam Rivera, 20 December 2026.

This is a test run of `domain-model`. Where the skill says to show the outline and wait for the person (step 3), the outline is written below and the run carries on without a confirmation. No one confirmed or corrected the frame, so the model rests on the frame as written here.

## Station
model (stage define), skill domain-model. The station is `enabled: false` in `factory/line.yaml` until the skill ships; the person asked for it by name, so it runs alone. run_if reads yes: PRD-001 moves seats, departure time spans, counts and permissions (rules 2 to 5, 11 to 14 and the who may change it table).

## Inputs passed
- PRD: `prds/PRD-001-guide-calendar-sync.md`, approved, updated 2026-12-20, graded pass
- grill record: `prds/PRD-001-grill.md`, session 1, G1 to G17
- decisions the PRD links: `decisions/DEC-002-guide-calendar-sync-verdict.md` and `decisions/DEC-003` to `DEC-019` (DEC-010 read, superseded by DEC-014)
- story rulings: `decisions/DEC-020-prd-001-story-rulings.md`, read because the approved stories rest on it
- stories: `stories/STORY-001` to `STORY-019`, approved; no test bases (`tests/` is empty)
- context: `context/glossary.md`, `context/strategy.md` (constraints); `.factory/config.yaml` names the vertical `marketplaces`
- register: `models/` is empty
- done_when: "every invariant tested with worked numbers; every break answered by a decision"
- workspace: `examples/waypoint/`

## Gate
- Action class of the station's write: write-workspace-draft (Green): the model is written as `draft`.
- No PRD line, story or decision is changed. Each break goes to Sam Rivera as a question in `outputs.md`.
- Autonomy level: 1.
- The docs adapter is `files`, so the model is written in `models/`.
- Another doer is writing a risk register in `prds/` at the same time; this run reads `prds/` and writes nothing there.

## The outline (step 3, shown here in place of a wait)

1. Terms: departure, departure span, local time, busy time, its start and end, tentative, close, block, held, hold, seat, booking, checkout already started, clash, double-booking, read, next refresh, hand close, office, office's choice, guide on a departure, company feed and tie, pilot counts.
2. Things that change together: a departure and its seats; a feed and its busy times on each read; a guide leaving; a tie; a close and the pilot counts.
3. Candidate invariants: INV-1 a feed keeps only start, end and the tentative mark; INV-2 a departure's span; INV-3 overlap closes; INV-4 seats sold, held and left, and sales after a close; INV-5 open only when no close holds; INV-6 nobody reopens while busy; INV-7 no outfitter read before the office's list; INV-8 one company feed per guide, one guide per company feed; INV-9 busy times held per feed; INV-10 the pilot counts.
4. Existing invariants in reach: none; the register is empty.
5. Edges: the booking and payment flow, holds, travellers' pages, support's pilot record, the data protection review (Q2), the engineering estimate (Q3), payouts and refunds.
6. Walks: INV-2, 3, 4, 5, 8, 9 and 10 move a quantity and are walked through all seven windows, in turn, with no sub-agents.

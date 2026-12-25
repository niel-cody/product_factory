---
id: RUN-2026-12-22-24-drafts-2
type: run
title: MOD-001 and D59, drafts, round 2
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-24-drafts, RUN-2026-12-22-24-review, MOD-001, PRD-001, PRD-001-grill, DEC-057, RUN-2026-12-22-23-review-2, RUN-2026-12-22-23-drafts-2]
sources: [models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md, factory/runs/RUN-2026-12-22-24/sam-review.md, factory/runs/RUN-2026-12-22-23/sam-review-2.md, factory/runs/RUN-2026-12-22-23/drafts-2.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 and D59, drafts, round 2

Sam Rivera asked for these in `sam-review.md`: with D59 in, the Baseline names D1 to D59 and the header G1 to G70, and the change log line names those lines too. Grill session 8's second round (RUN-2026-12-22-23, S8-10 to S8-14) gave D59 and DEC-057 from G69, and D48's words from G70. The model was walked against D59, and against D48 as G70 left it.

**D59 touches no invariant.** It says who raises support's alerts, not when a departure opens or closes; an alert opens and closes nothing. It shares terms with INV-4 and INV-5, as D43 and D46 do, and both pairs hold. It shares none with the other eight. It changes one thing in the model beyond the counts: the Events table names who raises each event, and D59 makes the alert Waypoint's (MV-15). **G70 changes nothing in the model.** It sets the words of the office's message in D48; the model cites D48 for the message, in the Events table and two contradiction rows, and never for its words.

`--stale` on MOD-001 as it stands, with RUN-2026-12-22-24's first round applied, lists one line: the Baseline, which names D1 to D58 (MV-10). Nothing else.

Each before is matched exactly once in the real file on 2026-12-22, after the first round was applied. Since then MV-10 to MV-16 are applied on Sam Rivera's answers in `sam-review-2.md`, with MV-12 edit 1 left out and Sam Rivera's changes to MV-12 and MV-16, as `sam-round-2.md` records; MV-17, drafted after, is not applied. The four lines decisions quote from MOD-001 are untouched.

| File | Items | Edits |
|---|---|---|
| `models/MOD-001-departure-availability.md` | MV-10, MV-11, MV-12, MV-13, MV-14, MV-15, MV-16, MV-17 | 13 |

1 file, 8 items, 13 edits, counted by command from this file's Before blocks (`grep -c '^Before:'`).

MV-16 adds to the change log line MV-8 added, which reads "on Sam Rivera's yes" for the first round. The added words read "for Sam Rivera's yes" while they wait; on a yes they read "on Sam Rivera's yes". Evidence still 0.72: 322 cited, 120 inferred and 5 assumed by count.

## The items

#### MV-10. The Baseline names D1 to D59 and DEC-057

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Sam Rivera asked for it: with D59 in, the Baseline must name D1 to D59. D59's root decision is DEC-057 (G69), so the Baseline's decision range runs to DEC-057.

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 to 8 left it, with its grill record (sessions 1 to 8), D1 to D58, DEC-002, DEC-003 to DEC-056 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 to 8 left it, with its grill record (sessions 1 to 8), D1 to D59, DEC-002, DEC-003 to DEC-057 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

#### MV-11. The header names G1 to G70, and DEC-057 behind D1 to D59

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Sam Rivera asked for it: the header must name G1 to G70. G69 gave D59 and DEC-057; G70 gave D48's words. The root decisions behind the D-entries now run to DEC-057.

Before:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9) and 7 (RUN-2026-12-22-15), each confirmed by Sam Rivera, and 8 (RUN-2026-12-22-23), applied on Sam Rivera's yes and not yet confirmed, with its grill record (sessions 1 to 8, G1 to G68) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-056 behind D1 to D58, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

After:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9) and 7 (RUN-2026-12-22-15), each confirmed by Sam Rivera, and 8 (RUN-2026-12-22-23), applied on Sam Rivera's yes and not yet confirmed, with its grill record (sessions 1 to 8, G1 to G70) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-057 behind D1 to D59, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

#### MV-12. Links name DEC-057, waiting for its grade

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

The two new rows in MV-14 cite D59 with its root decision, DEC-057, and the Links line says every decision a row cites is in links. DEC-057 is not graded yet, so the Links line says so, as it does for DEC-055's re-grade. MOD-001 is at draft, so the link raises no gate.

Before:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047, DEC-048, DEC-049, DEC-050, DEC-051, DEC-052, DEC-053, DEC-054, DEC-055, DEC-056, RISK-001]
```

After:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047, DEC-048, DEC-049, DEC-050, DEC-051, DEC-052, DEC-053, DEC-054, DEC-055, DEC-056, DEC-057, RISK-001]
```

Before:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, DEC-055 before grill session 8 amended it, so every decision a row cites is in links, with RISK-001.
```

After:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, DEC-055 before grill session 8 amended it, and DEC-057 waits for its grade, so every decision a row cites is in links, with RISK-001.
```

#### MV-13. The Walks line says D59 touches no invariant

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Sam Rivera asked for it: the model station should say in its walk line whether D59 touches an invariant. Walked against D59: it says who raises support's alerts, not when a departure opens or closes, so no invariant changes and no walk step moves.

Before:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12, and walked again in full by the doer in RUN-2026-12-22-16 against D57 and D58 and rule 14 as grill session 7 amended it, and walked again in full by the doer in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19, every identity recomputed at every step, and walked again in full by the doer in RUN-2026-12-22-24 against D57 and rule 14 as grill session 8 amended them; every walk is in section 7.
```

After:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12, and walked again in full by the doer in RUN-2026-12-22-16 against D57 and D58 and rule 14 as grill session 7 amended it, and walked again in full by the doer in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19, every identity recomputed at every step, and walked again in full by the doer in RUN-2026-12-22-24 against D57 and rule 14 as grill session 8 amended them; every walk is in section 7. D59, from grill session 8's second round, was walked in RUN-2026-12-22-24: it says who raises support's alerts, and it touches no invariant, since an alert opens and closes nothing; INV-4 and INV-5 against it hold in section 8 [I].
```

#### MV-14. INV-4 and INV-5 against D59, both hold; the pair line and intro

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: Yes: 131 items and 1310 pairs become 132 and 1320; 366 and 944 become 368 and 952

D59 shares terms with INV-4 and INV-5, as D43 and D46 do: a departure rule 11 closes, a balance, a start, no guide named. It shares none with the other eight invariants, as D43 and D46 share none. Both pairs hold. Items go from 131 to 132, and pairs from 1310 to 1320: 368 listed, 952 left out.

Before:

```text
| INV-4 | rule 17; D43 (DEC-043); D44 (DEC-044); D45 (DEC-045); D46 (DEC-046); D49 (DEC-047); D56 (DEC-054) | holds | a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request; support holds or refunds a balance; D46's check can end in a cancellation with a full refund; a traveller who pays for a held seat after the naming gets the same seven days, from being told or paying, whichever is later [E: prds/PRD-001-guide-calendar-sync.md]. In walk P9 and P10, J's hold still runs when guide C is named, so the office tells J and marks the held seat, J pays on the open departure, and J's week runs from 16:00 [I]. In walk P6 to P8 each refund frees seats and the sum stays 6, a balance moves money and no seat, and a cancelled departure leaves the model (Edges) [I] |
```

After:

```text
| INV-4 | rule 17; D43 (DEC-043); D44 (DEC-044); D45 (DEC-045); D46 (DEC-046); D49 (DEC-047); D56 (DEC-054) | holds | a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request; support holds or refunds a balance; D46's check can end in a cancellation with a full refund; a traveller who pays for a held seat after the naming gets the same seven days, from being told or paying, whichever is later [E: prds/PRD-001-guide-calendar-sync.md]. In walk P9 and P10, J's hold still runs when guide C is named, so the office tells J and marks the held seat, J pays on the open departure, and J's week runs from 16:00 [I]. In walk P6 to P8 each refund frees seats and the sum stays 6, a balance moves money and no seat, and a cancelled departure leaves the model (Edges) [I] |
| INV-4 | D59 (DEC-057) | holds | when rule 11 closes a departure and no guide is named, Waypoint raises support's alerts three working days before a balance falls due and seven days before the start [E: prds/PRD-001-guide-calendar-sync.md]; an alert moves no seat, and what support does with a balance or a booking is D43's and D46's, whose rows hold [I] |
```

Before:

```text
| INV-5 | D36 (DEC-036); D38 (DEC-038); D42 (DEC-042); D43 (DEC-043); D44 (DEC-044); D56 (DEC-054) | holds | each tells, refunds, alerts or pays around a leaving close, or keeps an account out of the pilot until its names pass rule 15 [E: prds/PRD-001-guide-calendar-sync.md]; only a naming in the leaver's place lifts L (D41) [I] |
```

After:

```text
| INV-5 | D36 (DEC-036); D38 (DEC-038); D42 (DEC-042); D43 (DEC-043); D44 (DEC-044); D56 (DEC-054) | holds | each tells, refunds, alerts or pays around a leaving close, or keeps an account out of the pilot until its names pass rule 15 [E: prds/PRD-001-guide-calendar-sync.md]; only a naming in the leaver's place lifts L (D41) [I] |
| INV-5 | D59 (DEC-057) | holds | D59 says who raises support's alerts while rule 11 holds a departure closed with no guide named [E: prds/PRD-001-guide-calendar-sync.md]; an alert opens and closes nothing, so L stays 1 until a naming in the leaver's place (D41) [I] |
```

Before:

```text
Pairs: 10 invariants against 131 items (rules 1 to 17, the eleven rows of who may change it, D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1310 pairs, 366 checked because they share a term, 944 left out because they share none; 99 were added in RUN-2026-12-22-21, after the grade in RUN-2026-12-22-19 found pairs left out that share a term, and 2 in RUN-2026-12-22-24, when rule 14 changed: INV-2 and INV-4 against rule 14, which that recount missed.
```

After:

```text
Pairs: 10 invariants against 132 items (rules 1 to 17, the eleven rows of who may change it, D1 to D59 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1320 pairs, 368 checked because they share a term, 952 left out because they share none; 99 were added in RUN-2026-12-22-21, after the grade in RUN-2026-12-22-19 found pairs left out that share a term, and 2 in RUN-2026-12-22-24, when rule 14 changed: INV-2 and INV-4 against rule 14, which that recount missed, and 2 more there for D59: INV-4 and INV-5 against D59, as for D43 and D46.
```

Before:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 366 pairs are listed; 944 share no term and are left out.
```

After:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D59 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 368 pairs are listed; 952 share no term and are left out.
```

#### MV-15. Events: Waypoint's alert to support

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

D59 makes the alert Waypoint's, where rule 17 said only that support is alerted. The Events table names who raises each event, so the alert gets a row. It moves no invariant.

Before:

```text
| Traveller cancels after a leaving | Before a guide is named, or within seven days of being told of a new one, or, for a seat held before the close and paid after the naming, seven days from being told or paying, whichever is later (rule 17; D45, D49, D56) | Seats; support's full refund [E: prds/PRD-001-guide-calendar-sync.md] | INV-4 |
```

After:

```text
| Traveller cancels after a leaving | Before a guide is named, or within seven days of being told of a new one, or, for a seat held before the close and paid after the naming, seven days from being told or paying, whichever is later (rule 17; D45, D49, D56) | Seats; support's full refund [E: prds/PRD-001-guide-calendar-sync.md] | INV-4 |
| Support alerted after a leaving | Waypoint raises it while rule 11 holds a departure closed and no guide is named: three working days before a balance on it falls due, and seven days before it starts (D59) | Support, whose guidance covers what it does with each [E: prds/PRD-001-guide-calendar-sync.md] | none: an alert opens and closes nothing [I] |
```

#### MV-16. Change log: the D59 lines

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Sam Rivera asked for it: the change log line MV-8 added names these lines too, once drafted. It waits on a yes, so it reads "for Sam Rivera's yes" for those lines until then.

Before:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-24 against PRD-001 as grill session 8 left it: INV-10 changes for D57's condition, with its reason, in its identity, its walk identity and the D57 row; step 25 reads 4, and steps 26 and 27 walk both sides of the condition; the Closure term and the counts line carry the condition; every identity recomputed at every step; INV-2 and INV-4 against rule 14 added, 366 pairs listed and 944 left out; the story citations follow the re-cut into STORY-021; the header, Baseline, Result and trade-off name session 8; on Sam Rivera's yes, with step 26 and the trade-off on Sam Rivera's changes to MV-2 and MV-7, applied in Sam Rivera's words. Evidence still 0.72: 319 cited, 116 inferred and 5 assumed by count.
```

After:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-24 against PRD-001 as grill session 8 left it: INV-10 changes for D57's condition, with its reason, in its identity, its walk identity and the D57 row; step 25 reads 4, and steps 26 and 27 walk both sides of the condition; the Closure term and the counts line carry the condition; every identity recomputed at every step; INV-2 and INV-4 against rule 14 added, 366 pairs listed and 944 left out; the story citations follow the re-cut into STORY-021; the header, Baseline, Result and trade-off name session 8; on Sam Rivera's yes, with step 26 and the trade-off on Sam Rivera's changes to MV-2 and MV-7, applied in Sam Rivera's words. Then, for D59 from grill session 8's second round: the header names G1 to G70 and DEC-057 behind D1 to D59, the Baseline names D1 to D59 and DEC-057, the Links line and links name DEC-057, waiting for its grade, the Walks line says D59 touches no invariant, an Events row names Waypoint's alert, and INV-4 and INV-5 against D59 hold, 368 pairs listed and 952 left out; RUN-2026-12-22-24, second round, for Sam Rivera's yes. Evidence still 0.72: 322 cited, 120 inferred and 5 assumed by count.
```

#### MV-17. The header: session 8 confirmed

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Sam Rivera asked for it in `sam-review-2.md`: once the confirmation of session 8 (S8-8 of RUN-2026-12-22-23) is applied, the header's "applied on Sam Rivera's yes and not yet confirmed" is no longer true. Session 8 joins the sessions each confirmed by Sam Rivera. The Baseline says "as grill sessions 5 to 8 left it" and makes no claim about confirmation, so it needs no change. Apply this only once Sam Rivera's confirmation is in session 8 of `prds/PRD-001-grill.md`: until then the before is the true line. Drafted on 2026-12-22, after the second round was applied; each before matched once then.

Before:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9) and 7 (RUN-2026-12-22-15), each confirmed by Sam Rivera, and 8 (RUN-2026-12-22-23), applied on Sam Rivera's yes and not yet confirmed, with its grill record (sessions 1 to 8, G1 to G70) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-057 behind D1 to D59, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

After:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9), 7 (RUN-2026-12-22-15) and 8 (RUN-2026-12-22-23), each confirmed by Sam Rivera, with its grill record (sessions 1 to 8, G1 to G70) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-057 behind D1 to D59, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

Before:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-24 against PRD-001 as grill session 8 left it: INV-10 changes for D57's condition, with its reason, in its identity, its walk identity and the D57 row; step 25 reads 4, and steps 26 and 27 walk both sides of the condition; the Closure term and the counts line carry the condition; every identity recomputed at every step; INV-2 and INV-4 against rule 14 added, 366 pairs listed and 944 left out; the story citations follow the re-cut into STORY-021; the header, Baseline, Result and trade-off name session 8; on Sam Rivera's yes, with step 26 and the trade-off on Sam Rivera's changes to MV-2 and MV-7, applied in Sam Rivera's words. Then, for D59 from grill session 8's second round: the header names G1 to G70 and DEC-057 behind D1 to D59, the Baseline names D1 to D59 and DEC-057, the Links line says DEC-057 joins links once it passes its own grade, the Walks line says D59 touches no invariant, an Events row names Waypoint's alert, and INV-4 and INV-5 against D59 hold, 368 pairs listed and 952 left out; RUN-2026-12-22-24, second round, on Sam Rivera's yes, with the Links line on Sam Rivera's change to MV-12, applied in Sam Rivera's words. Evidence still 0.72: 322 cited, 120 inferred and 5 assumed by count.
```

After:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-24 against PRD-001 as grill session 8 left it: INV-10 changes for D57's condition, with its reason, in its identity, its walk identity and the D57 row; step 25 reads 4, and steps 26 and 27 walk both sides of the condition; the Closure term and the counts line carry the condition; every identity recomputed at every step; INV-2 and INV-4 against rule 14 added, 366 pairs listed and 944 left out; the story citations follow the re-cut into STORY-021; the header, Baseline, Result and trade-off name session 8; on Sam Rivera's yes, with step 26 and the trade-off on Sam Rivera's changes to MV-2 and MV-7, applied in Sam Rivera's words. Then, for D59 from grill session 8's second round: the header names G1 to G70 and DEC-057 behind D1 to D59, the Baseline names D1 to D59 and DEC-057, the Links line says DEC-057 joins links once it passes its own grade, the Walks line says D59 touches no invariant, an Events row names Waypoint's alert, and INV-4 and INV-5 against D59 hold, 368 pairs listed and 952 left out; RUN-2026-12-22-24, second round, on Sam Rivera's yes, with the Links line on Sam Rivera's change to MV-12, applied in Sam Rivera's words. Evidence still 0.72: 322 cited, 120 inferred and 5 assumed by count.
- 2026-12-22 · Header: Sam Rivera confirmed grill session 8 (S8-8 of RUN-2026-12-22-23), so the header names session 8 among the sessions each confirmed by Sam Rivera and drops "applied on Sam Rivera's yes and not yet confirmed"; the Baseline says only "as grill sessions 5 to 8 left it", which stays true, so it does not change; MV-17 of RUN-2026-12-22-24, for Sam Rivera's yes. Evidence still 0.72: 322 cited, 120 inferred and 5 assumed by count.
```

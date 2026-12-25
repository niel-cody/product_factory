---
id: RUN-2026-12-22-6-drafts
type: run
title: Fixes after the regrades of 2026-12-22, RF-1 to RF-16
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-4-grade, RUN-2026-12-22-5-grade, PRD-001, PRD-001-grill, RISK-001, CTX-003, MOD-001, DEC-014, DEC-017, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-033, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047]
sources: [factory/runs/RUN-2026-12-22-4/grader.md, factory/runs/RUN-2026-12-22-5/grader.md, factory/runs/RUN-2026-12-22-3/sam-review.md, factory/runs/RUN-2026-12-22-3/sam-review-2.md, factory/runs/RUN-2026-12-21-11/sam-review.md, factory/runs/RUN-2026-12-21-11/sam-review-2.md, factory/runs/RUN-2026-12-20-25/outputs.md, factory/runs/RUN-2026-12-20-25/sam-review.md, factory/runs/RUN-2026-12-20-25/sam-review-6.md, factory/runs/RUN-2026-12-21-15/drafts.md, record/track-record.md, models/MOD-001-departure-availability.md]
updated: 2026-12-22
graded: none
light: amber
---

# Fixes after the regrades of 2026-12-22, RF-1 to RF-16

Both regrades of 2026-12-22 passed amber. The first (`factory/runs/RUN-2026-12-22-4/grader.md`) read DEC-021, DEC-024 and DEC-034 to DEC-047: 12 minors. The second (`factory/runs/RUN-2026-12-22-5/grader.md`) read PRD-001 and five more: 1 minor. This file drafts a fix for all 13, the faults the sweeps found in the same classes, the track record rows item 68 holds, and the Amber change that puts PRD-001 back to approved, each with its exact before and after, for Sam Rivera's yes item by item. Nothing here is applied.

Each before was matched once in its real file on 2026-12-22, after the grades were copied into the files' frontmatter. The whole set was applied in order to a copy, where the workspace check raises two gates and nothing else: PRD-001's links to DEC-023 and DEC-030, which are graded none (RF-16). With those two graded pass on the copy, the check passes. No before rests on another item's after.

- **Part A, the first regrade, RF-1 to RF-12.** Finding 1 is RF-1 to RF-3. Finding 2 is RF-4, finding 3 RF-5, and finding 4 RF-6 to RF-12.
- **Part B, the sweeps, RF-13 and RF-14.** Change log lines that name a yes for a change, in the two sets outside the seven files finding 4 names.
- **Part C, item 68, RF-15.** The track record rows for the decisions the links add.
- **Part D, the Amber change, RF-16.** PRD-001 back to approved, its links, the second regrade's one finding, and its change log line. It is last because it is the change the others lead to.

When applied: each changed file's `updated` becomes the apply date, and if that is not 2026-12-22, the change log lines take it too. `graded` stays pass on every file the grades passed: the grades call each fix a short edit that need not hold the links. Each change log line reads as it will once applied on a yes; a change applies in Sam Rivera's words, and its line says so.

| File | Items (RF-) | Edits |
|---|---|---|
| `decisions/DEC-040-award-scope-and-expiry.md` | 1 | 2 |
| `decisions/DEC-042-payout-on-a-leavers-departure.md` | 2 | 2 |
| `decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md` | 3 | 2 |
| `decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md` | 4, 12 | 4 |
| `decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md` | 5, 8 | 2 |
| `decisions/DEC-035-late-booking-shown-on-the-office-list.md` | 6 | 1 |
| `decisions/DEC-038-office-tells-the-traveller-after-a-leaving.md` | 7 | 1 |
| `decisions/DEC-043-balance-after-a-leaving.md` | 9 | 1 |
| `decisions/DEC-044-booked-travellers-told-of-a-leaving.md` | 10 | 1 |
| `decisions/DEC-045-full-refund-before-a-guide-is-named.md` | 11 | 1 |
| `prds/RISK-001-guide-calendar-sync.md` | 13 | 2 |
| `context/glossary.md` | 14 | 3 |
| `record/track-record.md` | 15 | 1 |
| `prds/PRD-001-guide-calendar-sync.md` | 16 | 5 |
| `prds/PRD-001-grill.md` | 16 | 1 |

15 files, 16 items, 29 edits.

## The items

### Part A: the regrade of the sixteen decisions (RUN-2026-12-22-4)

#### RF-1. DEC-040 Confidence: names DEC-021, and the raise stops there

File: `decisions/DEC-040-award-scope-and-expiry.md` · From: the grade in RUN-2026-12-22-4, finding 1 (minor)

DEC-040 widens rule 15's check, as DEC-039 does: DEC-021's Decision names both as widening it, and DEC-040 links DEC-021. DEC-021 (0.4) is held by DEC-017, which Q11's answer cannot raise, as Sam Rivera ruled at RG-59. The cell now names DEC-021 as a cap beside Q11. DEC-002, cited in the Context for its hard floor, is a limit the decision keeps, not a part its confidence rests on. The figure and the label stay.

Confidence:

Before:

```text
| Confidence | Low (0.4), PRD-001 Q11's (0.4): no file says what the sign-up records hold. PRD-001 Q11's answer, by 2027-02-26, would raise or lower it. [I] |
```

After:

```text
| Confidence | Low (0.4), no higher than DEC-021 (0.4), whose check it widens, or PRD-001 Q11 (0.4): no file says what the sign-up records hold. PRD-001 Q11's answer, by 2027-02-26, would lower it, or raise it no higher than DEC-021 allows. [I] |
```

Change log:

Before:

```text
- 2026-12-22: the Confidence names what would move it (finding 5); the glossary's label follows the whole Context sentence it covers (from the sweep); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the Confidence names DEC-021 as a cap beside Q11, and Q11's answer would lower it, or raise it no higher than DEC-021 allows (finding 1); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it (finding 5); the glossary's label follows the whole Context sentence it covers (from the sweep); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

#### RF-2. DEC-042 Confidence: names DEC-014 and DEC-017, and the raise stops there

File: `decisions/DEC-042-payout-on-a-leavers-departure.md` · From: the grade in RUN-2026-12-22-4, finding 1 (minor)

The hold acts on a departure that still names a guide who has left, which DEC-014 closes, and it ends when the office names another guide, as DEC-017 has the office do. DEC-042 links both. Q14's answer can raise neither, as the grill record's note after session 4's confirmation says of DEC-014. The cell now names both as caps beside Q14. The figure and the label stay.

Confidence:

Before:

```text
| Confidence | Low (0.4), PRD-001 Q14's (0.4): no file says how payout works on an outfitter account. The engineering lead's answer under PRD-001 Q14, by 2027-02-26, would raise or lower it. [I] |
```

After:

```text
| Confidence | Low (0.4), no higher than DEC-014 (0.4), whose leaving close the hold acts on, DEC-017 (0.4), whose naming of another guide ends the hold, or PRD-001 Q14 (0.4): no file says how payout works on an outfitter account. The engineering lead's answer under PRD-001 Q14, by 2027-02-26, would lower it, or raise it no higher than DEC-014 and DEC-017 allow. [I] |
```

Change log:

Before:

```text
- 2026-12-22: the Confidence names what would move it (finding 5); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the Confidence names DEC-014 and DEC-017 as caps beside Q14, and Q14's answer would lower it, or raise it no higher than they allow (finding 1); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it (finding 5); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

#### RF-3. DEC-046 Confidence: names DEC-014, and the raise stops there

File: `decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md` · From: the grade in RUN-2026-12-22-4, finding 1 (minor)

The seven-day check and the payout question both act on a departure still closed under rule 11, DEC-014's leaving close, which DEC-046 links. DEC-014's close already lifts only when the office names another guide, so the naming the check asks for is DEC-014's own route. DEC-042, also linked, is the payout hold beside this one: both wait on Q14, and neither rests on the other. The cell now names DEC-014 as a cap beside Q14. The figure and the label stay.

Confidence:

Before:

```text
| Confidence | Low (0.4), PRD-001 Q14's (0.4): no file says what the payout run reads. The engineering lead's answer under PRD-001 Q14, by 2027-02-26, would raise or lower it. [I] |
```

After:

```text
| Confidence | Low (0.4), no higher than DEC-014 (0.4), whose leaving close both the check and the payout question act on, or PRD-001 Q14 (0.4): no file says what the payout run reads. The engineering lead's answer under PRD-001 Q14, by 2027-02-26, would lower it, or raise it no higher than DEC-014 allows. [I] |
```

Change log:

Before:

```text
- 2026-12-22: the Confidence names what would move it (finding 5); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the Confidence names DEC-014 as a cap beside Q14, and Q14's answer would lower it, or raise it no higher than DEC-014 allows (finding 1); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it (finding 5); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

#### RF-4. DEC-047 Context: D43 and D45 as they read before G56

File: `decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md` · From: the grade in RUN-2026-12-22-4, finding 2 (minor)

Both D43 and D45 now say what follows once a guide is named, so the line reads as they stood before G56, as DEC-035, DEC-038 and DEC-039 word their before lines. Like those, it cites the before text: `drafts.md` in RUN-2026-12-21-15 holds D45 before G56 and the session's D43, and `sources` gains it. The label moves from inferred to cited, so the share is recounted: 5 cited, 6 inferred and 0 assumed, 0.45, from 0.36. DEC-047's change log line for this item is in RF-12.

Context:

Before:

```text
- D45 refunds in full a traveller who cancels before a guide is named, and D43 has support hold or refund a balance due with no guide named; neither says what follows once a guide is named. [I]
```

After:

```text
- Before G56, D45 refunded in full a traveller who cancelled before a guide was named, and D43 had support hold or refund a balance due with no guide named; neither said what a traveller who cancels once a guide is named gets. [E: factory/runs/RUN-2026-12-21-15/drafts.md]
```

sources:

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-15/sam-review.md, context/glossary.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, factory/runs/RUN-2026-12-21-15/sam-review-2.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-15/sam-review.md, context/glossary.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, factory/runs/RUN-2026-12-21-15/sam-review-2.md, factory/runs/RUN-2026-12-21-15/drafts.md]
```

evidence:

Before:

```text
evidence: 0.36
```

After:

```text
evidence: 0.45
```

#### RF-5. DEC-041 sources: RISK-001, which the Decision cites

File: `decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md` · From: the grade in RUN-2026-12-22-4, finding 3 (minor)

The Decision's last sentence cites RISK-001 R28 for why the reversal is safe, and R28 holds it. The root decision shape asks `sources` for every cited file. DEC-041's change log line for this item is in RF-8.

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review.md, decisions/DEC-020-prd-001-story-rulings.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, factory/runs/RUN-2026-12-21-15/drafts.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review.md, decisions/DEC-020-prd-001-story-rulings.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, factory/runs/RUN-2026-12-21-15/drafts.md, prds/RISK-001-guide-calendar-sync.md]
```

#### RF-6. DEC-035 change log: the Confidence was Sam Rivera's change to RG-5

File: `decisions/DEC-035-late-booking-shown-on-the-office-list.md` · From: the grade in RUN-2026-12-22-4, finding 4 (minor)

Sam Rivera answered RG-5 "Change.", and the Confidence went in in Sam Rivera's words, but the line ends "on Sam Rivera's yes". The line also records parts Sam Rivera said yes to, so it names the change and keeps the yes for the rest. The new line above it records this edit.

Before:

```text
- 2026-12-22: the Baseline's second sentence is labelled as inferred (finding 2); the Confidence names what would move it (finding 5); the Context line on the Clash row says what it read before G35, citing the before text (finding 6); the evidence share is recounted, 6 cited, 7 inferred and 0 assumed, 0.46; RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-5, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Baseline's second sentence is labelled as inferred (finding 2); the Confidence names what would move it, in Sam Rivera's words, Sam Rivera's change to RG-5 (finding 5); the Context line on the Clash row says what it read before G35, citing the before text (finding 6); the evidence share is recounted, 6 cited, 7 inferred and 0 assumed, 0.46; RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes to the rest.
```

#### RF-7. DEC-038 change log: the Confidence was Sam Rivera's change to RG-6

File: `decisions/DEC-038-office-tells-the-traveller-after-a-leaving.md` · From: the grade in RUN-2026-12-22-4, finding 4 (minor)

Sam Rivera answered RG-6 "Change.", and the Confidence went in in Sam Rivera's words, but the line ends "on Sam Rivera's yes". The line also records parts Sam Rivera said yes to, so it names the change and keeps the yes for the rest. The new line above it records this edit.

Before:

```text
- 2026-12-22: the Confidence names what would move it (finding 5); the Context line quotes DEC-024 as it read before G38, citing the before text (finding 7); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-6, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it, in Sam Rivera's words, Sam Rivera's change to RG-6 (finding 5); the Context line quotes DEC-024 as it read before G38, citing the before text (finding 7); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes to the rest.
```

#### RF-8. DEC-041 change log: the Confidence was Sam Rivera's change to RG-9

File: `decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md` · From: the grade in RUN-2026-12-22-4, finding 4 (minor)

Sam Rivera answered RG-9 "Change.", and the Confidence went in in Sam Rivera's words, but the line ends "on Sam Rivera's yes". The line also records parts Sam Rivera said yes to, so it names the change and keeps the yes for the rest. The new line above it records this edit. It also records RF-5, in the same file.

Before:

```text
- 2026-12-22: the Baseline's second sentence cites DEC-020 (finding 4); the Confidence names what would move it (finding 5); the evidence share is recounted, 6 cited, 6 inferred and 0 assumed, 0.50; RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: `sources` names RISK-001, which the Decision cites (finding 3); the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-9, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Baseline's second sentence cites DEC-020 (finding 4); the Confidence names what would move it, in Sam Rivera's words, Sam Rivera's change to RG-9 (finding 5); the evidence share is recounted, 6 cited, 6 inferred and 0 assumed, 0.50; RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes to the rest.
```

#### RF-9. DEC-043 change log: the Confidence was Sam Rivera's change to RG-11

File: `decisions/DEC-043-balance-after-a-leaving.md` · From: the grade in RUN-2026-12-22-4, finding 4 (minor)

Sam Rivera answered RG-11 "Change.", and the Confidence went in in Sam Rivera's words, but the line ends "on Sam Rivera's yes". The line records that change alone, so it now says so, as DEC-021's session 4 line does. The new line above it records this edit.

Before:

```text
- 2026-12-22: the Confidence names what would move it (from the sweep); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-11, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it (from the sweep); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's change to RG-11, applied in Sam Rivera's words.
```

#### RF-10. DEC-044 change log: the Confidence was Sam Rivera's change to RG-12

File: `decisions/DEC-044-booked-travellers-told-of-a-leaving.md` · From: the grade in RUN-2026-12-22-4, finding 4 (minor)

Sam Rivera answered RG-12 "Change.", and the Confidence went in in Sam Rivera's words, but the line ends "on Sam Rivera's yes". The line records that change alone, so it now says so, as DEC-021's session 4 line does. The new line above it records this edit.

Before:

```text
- 2026-12-22: the Confidence names what would move it (finding 5); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-12, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it (finding 5); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's change to RG-12, applied in Sam Rivera's words.
```

#### RF-11. DEC-045 change log: the Confidence was Sam Rivera's change to RG-13

File: `decisions/DEC-045-full-refund-before-a-guide-is-named.md` · From: the grade in RUN-2026-12-22-4, finding 4 (minor)

Sam Rivera answered RG-13 "Change.", and the Confidence went in in Sam Rivera's words, but the line ends "on Sam Rivera's yes". The line also records parts Sam Rivera said yes to, so it names the change and keeps the yes for the rest. The new line above it records this edit.

Before:

```text
- 2026-12-22: the Confidence names what would move it (finding 5); `links` names DEC-047, which the Decision cites (finding 10); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-13, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it, in Sam Rivera's words, Sam Rivera's change to RG-13 (finding 5); `links` names DEC-047, which the Decision cites (finding 10); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes to the rest.
```

#### RF-12. DEC-047 change log: the Confidence was Sam Rivera's change to RG-15

File: `decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md` · From: the grade in RUN-2026-12-22-4, finding 4 (minor)

Sam Rivera answered RG-15 "Change.", and the Confidence went in in Sam Rivera's words, but the line ends "on Sam Rivera's yes". The line also records parts Sam Rivera said yes to, so it names the change and keeps the yes for the rest. The new line above it records this edit. It also records RF-4, in the same file.

Before:

```text
- 2026-12-22: the Confidence names what would move it (finding 5); `sources` names `factory/runs/RUN-2026-12-21-15/sam-review-2.md` (finding 11); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the Context line says what D43 and D45 said before G56, citing the before text, which `sources` now names, and the evidence share is recounted, 5 cited, 6 inferred and 0 assumed, 0.45 (finding 2); the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-15, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it, in Sam Rivera's words, Sam Rivera's change to RG-15 (finding 5); `sources` names `factory/runs/RUN-2026-12-21-15/sam-review-2.md` (finding 11); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes to the rest.
```

### Part B: the change log sweep

#### RF-13. RISK-001 change log: three risk cells were Sam Rivera's changes

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep of the change log wording class (finding 4's class)

Sam Rivera answered RG-29 (R22), RG-31 (R26) and RG-38 (R2) "Change.", with full replacement text, and each cell went in in Sam Rivera's words. The line of RUN-2026-12-22-3 says only "on Sam Rivera's yes". It now names the three changes and keeps the yes for the rest. The new line goes at the top, newest first.

Change log, new line:

Before:

```text
- 2026-12-22 · RUN-2026-12-22-3, round 2, the sweep after Sam Rivera's mover changes, on Sam Rivera's yes: the confidence line says Q13's answer on a reopened hold would lower it, or raise it no higher than R20 and R24 allow.
```

After:

```text
- 2026-12-22 · RUN-2026-12-22-6, the sweep of change log wording after the grade in RUN-2026-12-22-4, on Sam Rivera's yes: the line of RUN-2026-12-22-3 says the risk cells of R2, R22 and R26 went in on Sam Rivera's changes, in Sam Rivera's words.
- 2026-12-22 · RUN-2026-12-22-3, round 2, the sweep after Sam Rivera's mover changes, on Sam Rivera's yes: the confidence line says Q13's answer on a reopened hold would lower it, or raise it no higher than R20 and R24 allow.
```

Change log, the line of RUN-2026-12-22-3:

Before:

```text
- 2026-12-22 · RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2, findings 1 and 3, and the sweep, on Sam Rivera's yes: the header and the baseline name PRD-001 at updated 2026-12-22; the confidence line names the controls Sam Rivera chose for R38 to R40 and what R38's and R39's still wait on, and carries its label; the risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with session 4's controls in place, R2's, R10's, R20's, R27's and R38's found by the sweep; the header says each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them before session 4; the evidence share is recounted, 70 cited, 70 inferred and 8 assumed, 0.47.
```

After:

```text
- 2026-12-22 · RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2, findings 1 and 3, and the sweep, on Sam Rivera's yes, with the risk cells of R2, R22 and R26 in Sam Rivera's words, Sam Rivera's changes to RG-38, RG-29 and RG-31: the header and the baseline name PRD-001 at updated 2026-12-22; the confidence line names the controls Sam Rivera chose for R38 to R40 and what R38's and R39's still wait on, and carries its label; the risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with session 4's controls in place, R2's, R10's, R20's, R27's and R38's found by the sweep; the header says each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them before session 4; the evidence share is recounted, 70 cited, 70 inferred and 8 assumed, 0.47.
```

#### RF-14. Glossary change log: two lines were Sam Rivera's changes

File: `context/glossary.md` · From: the sweep of the change log wording class (finding 4's class)

In RUN-2026-12-21-11 Sam Rivera answered R7-35 "Change: the lines go oldest first" and R8-3 "Change to (a): a semicolon between the two senses", with the Block row in Sam Rivera's words. Both lines end "on Sam Rivera's yes". Each now names the change. The glossary's change log runs oldest first, so the new line goes at the end.

Change log, R7-35 line:

Before:

```text
- 2026-12-21: this change log added in RUN-2026-12-21-11, after the grade in RUN-2026-12-21-9 found session 2's changes had none; on Sam Rivera's yes.
```

After:

```text
- 2026-12-21: this change log added in RUN-2026-12-21-11, after the grade in RUN-2026-12-21-9 found session 2's changes had none; on Sam Rivera's change to R7-35, which put the drafter's lines oldest first.
```

Change log, R8-3 line:

Before:

```text
- 2026-12-21: the Block row's hand mark names the office too, on an outfitter account, as PRD-001 rule 13 and row 10 of who may change it let the office close an outfitter departure by hand; drafted in RUN-2026-12-21-11 after the grade in RUN-2026-12-21-9, on Sam Rivera's yes.
```

After:

```text
- 2026-12-21: the Block row's hand mark names the office too, on an outfitter account, as PRD-001 rule 13 and row 10 of who may change it let the office close an outfitter departure by hand; drafted in RUN-2026-12-21-11 after the grade in RUN-2026-12-21-9, applied in Sam Rivera's words, Sam Rivera's change to R8-3.
```

Change log, new last line:

Before:

```text
- 2026-12-22: the line of 2026-12-21 from PRD-001's grill session 4 reads as applied, on Sam Rivera's yes to S4-44; RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2, finding 5, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the line of 2026-12-21 from PRD-001's grill session 4 reads as applied, on Sam Rivera's yes to S4-44; RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2, finding 5, on Sam Rivera's yes.
- 2026-12-22: the lines of RUN-2026-12-21-11 on this change log and on the Block row say each went in on Sam Rivera's change, R7-35 in Sam Rivera's order and R8-3 in Sam Rivera's words; RUN-2026-12-22-6, the sweep of change log wording after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
```

### Part C: item 68

#### RF-15. Track record: item 68's rows for DEC-022 to DEC-032

File: `record/track-record.md` · From: item 68 of RUN-2026-12-20-25, held until the links go in

Item 68 was approved as twelve rows, DEC-021 to DEC-032, appended in one go once the decisions settled. Since then, row 126 gave DEC-021 its first row, after grill session 4, and says so, so a second DEC-021 row of 2026-12-21 would make that note untrue; it is left out, and part 2 of `sam-round-1.md` asks Sam Rivera. Nine rows are item 68's words exactly. Two calls moved in grill session 4, so their rows say the call as it stands, and their notes say so: DEC-024 (D38: after a leaving the office tells the traveller, and a leaving's close refuses a held seat too) and DEC-030 (D34 and D35: an edit's close joins the count, and the clash takes a held seat after a leaving and a late booking). Every confidence and check date matches its file. The rows are appended after the last row, never inserted.

Before:

```text
| 2026-12-22 | verify-before-send | DEC-021, DEC-024, DEC-034 to DEC-047 | Pass at grill (regrade) with 12 minors and no file above two (DEC-040, DEC-042 and DEC-046 say an answer would raise a confidence that DEC-021 or DEC-014 caps; DEC-047 describes D43 and D45 as they stood before G56; DEC-041 cites RISK-001, which its frontmatter omits; seven change log lines name a yes for a change in Sam Rivera's words); RUN-2026-12-22-1's eleven findings fixed and each class swept; every quote of Sam Rivera, figure, evidence share and confidence pair holds | high | 2027-01-21 | open | RUN-2026-12-22-4 |
```

After:

```text
| 2026-12-22 | verify-before-send | DEC-021, DEC-024, DEC-034 to DEC-047 | Pass at grill (regrade) with 12 minors and no file above two (DEC-040, DEC-042 and DEC-046 say an answer would raise a confidence that DEC-021 or DEC-014 caps; DEC-047 describes D43 and D45 as they stood before G56; DEC-041 cites RISK-001, which its frontmatter omits; seven change log lines name a yes for a change in Sam Rivera's words); RUN-2026-12-22-1's eleven findings fixed and each class swept; every quote of Sam Rivera, figure, evidence share and confidence pair holds | high | 2027-01-21 | open | RUN-2026-12-22-4 |
| 2026-12-21 | grill-me | DEC-022 | Each feed's link is kept as a secret: stored encrypted, shown only as its site once saved, never logged, deleted with the feed | medium (0.5) | 2027-02-26 | open | RUN-2026-12-20-25; PRD-001 D19, grill session 2, G19 |
| 2026-12-21 | grill-me | DEC-023 | Overlap is judged again at once when a departure is edited, against the busy times already held | medium (0.5) | 2027-03-05 | open | RUN-2026-12-20-25; PRD-001 D20, grill session 2, G20 |
| 2026-12-21 | grill-me | DEC-024 | A seat held before a read's or a guide's leaving's close cannot be paid for once it closes; the held seat shows as a clash, and the guide tells the traveller it was held for, or after a leaving the office does | low (0.4) | 2027-06-30 | open | RUN-2026-12-20-25; PRD-001 D21, grill session 2, G21; the call as it stands after grill session 4 (D38) |
| 2026-12-21 | grill-me | DEC-025 | A checkout under way when a guide's leaving closes the departure completes, as D6 | low (0.4) | 2027-06-30 | open | RUN-2026-12-20-25; PRD-001 D22, grill session 2, G22 |
| 2026-12-21 | grill-me | DEC-026 | A feed with zone-less busy times tells the guide they are read in each departure's local time; D17 stands | low (0.4) | 2027-03-05 | open | RUN-2026-12-20-25; PRD-001 D23, grill session 2, G23 |
| 2026-12-21 | grill-me | DEC-027 | Rule 1's start and end keep the form the feed gives; a named time zone fixes the moment and is not kept | medium (0.5) | 2027-02-26 | open | RUN-2026-12-20-25; PRD-001 D24, grill session 2, G24 |
| 2026-12-21 | grill-me | DEC-028 | "Keep open" set by the office on a closed departure is kept, and the office is told it applies from the next busy time | low (0.4) | 2027-06-30 | open | RUN-2026-12-20-25; PRD-001 D25, grill session 2, G25 |
| 2026-12-21 | grill-me | DEC-029 | Rule 14's first count adds one per departure going from open to closed, however many busy times close it | medium (0.5) | 2027-06-30 | open | RUN-2026-12-20-25; PRD-001 D26, grill session 2, G26 (recommendation overruled) |
| 2026-12-21 | grill-me | DEC-030 | Booking records count every checkout completed after a read or an edit closed its departure; a clash is rule 4's meaning, a held seat after a leaving and a booking completed after a leaving's close included | low (0.4) | 2027-06-30 | open | RUN-2026-12-20-25; PRD-001 D28, grill session 2, G28; the call as it stands after grill session 4 (D34, D35) |
| 2026-12-21 | grill-me | DEC-031 | A busy time that moves but still overlaps the departure it closed starts no new closure; narrows DEC-020 call 28 | medium (0.5) | 2027-06-30 | open | RUN-2026-12-20-25; PRD-001 D30, grill session 2, G30 |
| 2026-12-21 | grill-me | DEC-032 | A closure counts as never firmed up only if no firm busy time held it; one mark per closure, deleted with the counts | medium (0.5) | 2027-02-26 | open | RUN-2026-12-20-25; PRD-001 D31 and D32, grill session 2, G31 and G32 |
```

### Part D: the Amber change, last

#### RF-16. Amber: PRD-001 back to approved, with its links, Related and change log line

File: `prds/PRD-001-grill.md`, `prds/PRD-001-guide-calendar-sync.md` · From: RUN-2026-12-22-5, finding 1 (minor), and the destination both grades name: amend-approved-artifact, Amber

This is the change that puts PRD-001 back to approved. Both regrades passed, and each names this as the next action, on Sam Rivera's yes. Status goes from in-review to approved; `graded` is already pass and `light` stays amber. `links` gain DEC-020, the story rulings PRD-001 rests on; DEC-021 to DEC-032, item 29 exactly as approved, in the same order; DEC-034 to DEC-047; and RISK-001, the register its Risks section names. Related's last line names MOD-001, linked as the other lines link their files, at draft, with the designs not yet made. Each of its two sentences carries a label, since the grade found the old line an unlabelled claim: MOD-001's own frontmatter shows it at draft, and no design file is in the workspace. `sources` gains MOD-001. The share stays 0.49: 107 cited, 99 inferred and 11 assumed. The change log line records all of it. Last, the grill record's item 29 line is ticked in the same change, as Sam Rivera asked in RUN-2026-12-20-25 `sam-review-6.md`: "When item 29's links go in, tick its line in the same change." Only the box changes; session 2's words stay. One gate stands: DEC-023 and DEC-030 are graded none, since grill session 4 changed them, so the workspace check refuses PRD-001's links to them until each passes a grade. Item 29 has the twelve go in together, so this item waits for that grade, or comes back to Sam Rivera (part 2 of `sam-round-1.md`).

Frontmatter, status (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
status: in-review
```

After:

```text
status: approved
```

Frontmatter, links (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
links: [IDEA-002, DEC-002, RES-002, CTX-002, PRD-001-grill, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019]
```

After:

```text
links: [IDEA-002, DEC-002, RES-002, CTX-002, PRD-001-grill, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047, RISK-001]
```

Frontmatter, sources (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
sources: [ideas/IDEA-002-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, research/RES-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/README.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md, prds/RISK-001-guide-calendar-sync.md]
```

After:

```text
sources: [ideas/IDEA-002-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, research/RES-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/README.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md]
```

Related (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- Model and designs: not yet made
```

After:

```text
- Model: [MOD-001](../models/MOD-001-departure-availability.md), at draft. [E: models/MOD-001-departure-availability.md] Designs: not yet made. [I]
```

Change log (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- 2026-12-22 · Users, Non-scope, Decisions D47 and frontmatter: D47's quote of Sam Rivera carries its label, the anti-persona line cites the strategy and the seat-count line labels its inference; `sources` names RISK-001; the evidence share stays 0.49, 106 cited, 98 inferred and 11 assumed. RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2, finding 4, and the sweep, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22 · Frontmatter and Related: status approved again, graded pass in RUN-2026-12-22-5; `links` gain DEC-020, DEC-021 to DEC-032 (item 29 of RUN-2026-12-20-25), DEC-034 to DEC-047 and RISK-001, each graded pass; Related names MOD-001, at draft, and says the designs are not yet made, each sentence labelled, and `sources` names MOD-001 (RUN-2026-12-22-5, finding 1); the evidence share stays 0.49, 107 cited, 99 inferred and 11 assumed. RUN-2026-12-22-6, amend-approved-artifact, on Sam Rivera's yes.
- 2026-12-22 · Users, Non-scope, Decisions D47 and frontmatter: D47's quote of Sam Rivera carries its label, the anti-persona line cites the strategy and the seat-count line labels its inference; `sources` names RISK-001; the evidence share stays 0.49, 106 cited, 98 inferred and 11 assumed. RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2, finding 4, and the sweep, on Sam Rivera's yes.
```

Grill record, item 29 (`prds/PRD-001-grill.md`):

Before:

```text
- [ ] Item 29, PRD-001's links to DEC-021 to DEC-032: approved, and waiting on the grades of DEC-021 to DEC-032, as the item says. The twelve links go in together, exactly as shown, once all twelve decisions pass. If any does not pass, item 29 comes back to Sam Rivera.
```

After:

```text
- [x] Item 29, PRD-001's links to DEC-021 to DEC-032: approved, and waiting on the grades of DEC-021 to DEC-032, as the item says. The twelve links go in together, exactly as shown, once all twelve decisions pass. If any does not pass, item 29 comes back to Sam Rivera.
```

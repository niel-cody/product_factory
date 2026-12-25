---
id: RUN-2026-12-22-6-rf16-diff
type: run
title: Last check before PRD-001 goes back to approved, RF-15 to RF-18
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-6-drafts, RUN-2026-12-22-6-round-1, RUN-2026-12-22-6-review, RUN-2026-12-22-7-grade, PRD-001, PRD-001-grill, DEC-013, DEC-023, DEC-024, DEC-030, DEC-034, DEC-035]
sources: [factory/runs/RUN-2026-12-22-6/drafts.md, factory/runs/RUN-2026-12-22-6/sam-review.md, factory/runs/RUN-2026-12-22-7/grader.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, record/track-record.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-030-count-every-late-checkout.md, decisions/DEC-034-checkout-completes-at-an-edits-close.md]
updated: 2026-12-22
graded: none
light: amber
---

# Last check before PRD-001 goes back to approved, RF-15 to RF-18

This is every line that will change when the last four items go in, before and after, in the order they apply. Nothing in it is applied. RF-1 to RF-14 went in on 2026-12-22, on Sam Rivera's yes (`sam-review.md`).

DEC-023 and DEC-030 passed their fresh grade, amber, with one minor each (`factory/runs/RUN-2026-12-22-7/grader.md`), and both files now read `graded: pass`. That meets the condition Sam Rivera set on RF-15 and RF-16. The grade's two minors are drafted here as RF-17 and RF-18, for Sam Rivera's yes.

| Order | Item | File | What changes | Answer so far |
|---|---|---|---|---|
| 1 | RF-17 | DEC-030 | Confidence names DEC-034 and DEC-035 beside DEC-024, and the raise stops at all three (grade RUN-2026-12-22-7, finding 1); its change log line | New: waits on Sam Rivera's yes |
| 2 | RF-18 | DEC-023 | Confidence names DEC-013 (0.6) above it (finding 2); its change log line | New: waits on Sam Rivera's yes |
| 3 | RF-15 | Track record | Item 68's eleven rows, appended after the last row | Yes, on the same condition as RF-16 |
| 4 | RF-16 | PRD-001, the grill record | The Amber change, as Sam Rivera changed it: status approved, `links`, `sources`, Risks, D33 and D34, Related, the change log line in Sam Rivera's words, and item 29's tick | Change, in Sam Rivera's words, approved once DEC-023 and DEC-030 pass |

RF-17 and RF-18 go first, so the two decisions are settled before the rows that cite them and the links that rest on them. No before rests on another item's after. Each before matches its real file once today, and each after matches once on a copy with all four applied.

Checks, as of 2026-12-22:

- **The condition on RF-15.** Sam Rivera asked that each row's confidence and check date be checked once more against its file at apply. The grade moved neither: DEC-023 is medium (0.5) with check date 2027-03-05, and DEC-030 is low (0.4) with 2027-06-30. RF-17 and RF-18 move no figure. Every other row matches its file.
- **RF-15's before has moved.** The track record gained a row after RF-15 was drafted: the grade of DEC-023 and DEC-030. RF-15's rows now follow that row, so they still go at the end. Its rows are as Sam Rivera approved them.
- **The workspace check on the copy, with all four applied**, passes: no gates. On the 17 files the items touch, `--hedges` lists 0, `--movers` 0, `--stale` 1 and `--unlabelled` 707. On the real tree today `--movers` lists 1, DEC-030, which RF-17 fixes. The stale line is the grill record's session 2 header, which stays. The unlabelled count rises by 10: RF-15's eleven rows, less Related's old line, which RF-16 labels.
- **Shares.** No label moves in RF-17 or RF-18: DEC-030 stays 0.45, DEC-023 0.36. PRD-001 stays 0.49.
- **One thing to know about RF-17.** DEC-034's own cell names DEC-030 as its cap ("no higher than DEC-030 (0.4), whose count it widens"). Once RF-17 goes in, each names the other. Both sit at 0.4, so neither figure is wrong, and the grade asked for DEC-034 by name. But the pair can rise only together, on Q12 and on what holds DEC-024 and DEC-035. RF-17 is drafted as the grade asked.

## The lines, in apply order

### RF-17. DEC-030 Confidence: names DEC-034 and DEC-035 as caps

1. Confidence (`decisions/DEC-030-count-every-late-checkout.md`)

Before:

```text
| Confidence | Low (0.4), no higher than PRD-001 Q12 (0.4), which asks the booking records assumption it rests on, or DEC-024 (0.4), whose held-seat clash its Decision carries; DEC-007's own reason holds at 0.6. Q12's answer by 2027-02-26 would raise it, or, if the records must be built first, leave it until they are. [I] |
```

After:

```text
| Confidence | Low (0.4), no higher than PRD-001 Q12 (0.4), which asks the booking records assumption it rests on, DEC-024 (0.4), whose held-seat clash its Decision carries, DEC-034 (0.4), whose edit close its count takes, or DEC-035 (0.4), whose late-booking clash its Decision carries; DEC-007's own reason holds at 0.6. Q12's answer by 2027-02-26 would lower it, or raise it no higher than DEC-024, DEC-034 and DEC-035 allow, or, if the records must be built first, leave it until they are. [I] |
```

2. Change log, new line (`decisions/DEC-030-count-every-late-checkout.md`)

Before:

```text
- 2026-12-22: the line of 2026-12-21 from grill session 4 reads as applied (from the sweep; this file is in neither set); RUN-2026-12-22-3, after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the Confidence names DEC-034 and DEC-035 beside DEC-024, and Q12's answer would lower it, or raise it no higher than DEC-024, DEC-034 and DEC-035 allow (finding 1); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-7, on Sam Rivera's yes.
- 2026-12-22: the line of 2026-12-21 from grill session 4 reads as applied (from the sweep; this file is in neither set); RUN-2026-12-22-3, after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes.
```

### RF-18. DEC-023 Confidence: names DEC-013 above it

3. Confidence (`decisions/DEC-023-overlap-judged-again-on-edit.md`)

Before:

```text
| Confidence | Medium (0.5), no higher than DEC-012 and DEC-019 (each 0.5), whose way of judging overlap it applies at the edit. The engineering estimate (Q3) would lower it if judging on an edit proves costly. [I] |
```

After:

```text
| Confidence | Medium (0.5), no higher than DEC-012 and DEC-019 (each 0.5), whose way of judging overlap it applies at the edit; DEC-013's span (0.6) holds above it. The engineering estimate (Q3) would lower it if judging on an edit proves costly. [I] |
```

4. Change log, new line (`decisions/DEC-023-overlap-judged-again-on-edit.md`)

Before:

```text
- 2026-12-22: the line of 2026-12-21 from grill session 4 reads as applied (from the sweep; this file is in neither set); RUN-2026-12-22-3, after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: the Confidence names DEC-013, whose span an edit to the start or the length changes, at 0.6, above it (finding 2); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-7, on Sam Rivera's yes.
- 2026-12-22: the line of 2026-12-21 from grill session 4 reads as applied (from the sweep; this file is in neither set); RUN-2026-12-22-3, after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes.
```

### RF-15. Track record: item 68's rows for DEC-022 to DEC-032

5. Rows appended, after the last row (`record/track-record.md`)

Before:

```text
| 2026-12-22 | verify-before-send | DEC-023 and DEC-030 | Pass at grill (regrade after session 4 and RUN-2026-12-22-3) with two minors, one per file (DEC-030 says PRD-001 Q12's answer would raise a confidence that DEC-024 caps, and its cell names neither DEC-034 nor DEC-035, which its Decision now carries; DEC-023's cell does not name DEC-013, which it rests on); every quote of Sam Rivera, figure, evidence share, confidence pair and change log line holds; done-when met | high | 2027-01-21 | open | RUN-2026-12-22-7 |
```

After:

```text
| 2026-12-22 | verify-before-send | DEC-023 and DEC-030 | Pass at grill (regrade after session 4 and RUN-2026-12-22-3) with two minors, one per file (DEC-030 says PRD-001 Q12's answer would raise a confidence that DEC-024 caps, and its cell names neither DEC-034 nor DEC-035, which its Decision now carries; DEC-023's cell does not name DEC-013, which it rests on); every quote of Sam Rivera, figure, evidence share, confidence pair and change log line holds; done-when met | high | 2027-01-21 | open | RUN-2026-12-22-7 |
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

### RF-16. The Amber change: PRD-001 back to approved, as Sam Rivera changed it

6. Frontmatter, status (`prds/PRD-001-guide-calendar-sync.md`)

Before:

```text
status: in-review
```

After:

```text
status: approved
```

7. Frontmatter, links (`prds/PRD-001-guide-calendar-sync.md`)

Before:

```text
links: [IDEA-002, DEC-002, RES-002, CTX-002, PRD-001-grill, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019]
```

After:

```text
links: [IDEA-002, DEC-002, RES-002, CTX-002, PRD-001-grill, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047, RISK-001]
```

8. Frontmatter, sources (`prds/PRD-001-guide-calendar-sync.md`)

Before:

```text
sources: [ideas/IDEA-002-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, research/RES-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/README.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md, prds/RISK-001-guide-calendar-sync.md]
```

After:

```text
sources: [ideas/IDEA-002-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, research/RES-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/README.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md]
```

9. Risks (Sam Rivera's edit 1) (`prds/PRD-001-guide-calendar-sync.md`)

Before:

```text
so its rows are not restated here. [E: prds/RISK-001-guide-calendar-sync.md] It joins `links` once it passes its grade. This section keeps
```

After:

```text
so its rows are not restated here. [E: prds/RISK-001-guide-calendar-sync.md] This section keeps
```

10. Decisions, D33 and D34 (Sam Rivera's edit 2) (`prds/PRD-001-guide-calendar-sync.md`)

Before:

```text
Status: held. Not a root decision: it reads one case of rule 14 and rests on D31 and D20, as D32 rests on D31.
**PRD-001 D34 · A checkout already started when an edit to a departure closes it on a busy time already held completes, and its booking is a clash under rule 4, as D6 has it for a read; an edit's close joins D28's count and Q12.**
```

After:

```text
Status: held. Not a root decision: it reads one case of rule 14 and rests on D31 and D20, as D32 rests on D31.

**PRD-001 D34 · A checkout already started when an edit to a departure closes it on a busy time already held completes, and its booking is a clash under rule 4, as D6 has it for a read; an edit's close joins D28's count and Q12.**
```

11. Related (`prds/PRD-001-guide-calendar-sync.md`)

Before:

```text
- Model and designs: not yet made
```

After:

```text
- Model: [MOD-001](../models/MOD-001-departure-availability.md), at draft. [E: models/MOD-001-departure-availability.md] Designs: not yet made. [I]
```

12. Change log, new line in Sam Rivera's words (Sam Rivera's edit 3) (`prds/PRD-001-guide-calendar-sync.md`)

Before:

```text
- 2026-12-22 · Users, Non-scope, Decisions D47 and frontmatter: D47's quote of Sam Rivera carries its label, the anti-persona line cites the strategy and the seat-count line labels its inference; `sources` names RISK-001; the evidence share stays 0.49, 106 cited, 98 inferred and 11 assumed. RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2, finding 4, and the sweep, on Sam Rivera's yes.
```

After:

```text
- 2026-12-22 · Frontmatter, Risks, Decisions and Related: status approved again, graded pass in RUN-2026-12-22-5; `links` gain DEC-020, DEC-021 to DEC-032 (item 29 of RUN-2026-12-20-25), DEC-034 to DEC-047 and RISK-001, each graded pass; Risks drops its line that RISK-001 joins `links` once it passes its grade, now that it has; a blank line parts D33 from D34; Related names MOD-001, at draft, and says the designs are not yet made, each sentence labelled, and `sources` names MOD-001 (RUN-2026-12-22-5, finding 1); the evidence share stays 0.49, 107 cited, 99 inferred and 11 assumed. RUN-2026-12-22-6, amend-approved-artifact, on Sam Rivera's change to RF-16, applied in Sam Rivera's words.
- 2026-12-22 · Users, Non-scope, Decisions D47 and frontmatter: D47's quote of Sam Rivera carries its label, the anti-persona line cites the strategy and the seat-count line labels its inference; `sources` names RISK-001; the evidence share stays 0.49, 106 cited, 98 inferred and 11 assumed. RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2, finding 4, and the sweep, on Sam Rivera's yes.
```

13. Grill record, item 29 (`prds/PRD-001-grill.md`)

Before:

```text
- [ ] Item 29, PRD-001's links to DEC-021 to DEC-032: approved, and waiting on the grades of DEC-021 to DEC-032, as the item says. The twelve links go in together, exactly as shown, once all twelve decisions pass. If any does not pass, item 29 comes back to Sam Rivera.
```

After:

```text
- [x] Item 29, PRD-001's links to DEC-021 to DEC-032: approved, and waiting on the grades of DEC-021 to DEC-032, as the item says. The twelve links go in together, exactly as shown, once all twelve decisions pass. If any does not pass, item 29 comes back to Sam Rivera.
```

Apply all four in one change, then run the workspace check on the real tree. If either decision's grade is reopened, or a before no longer matches once, nothing of RF-15 or RF-16 goes in, and item 29 comes back to Sam Rivera, as its line says.

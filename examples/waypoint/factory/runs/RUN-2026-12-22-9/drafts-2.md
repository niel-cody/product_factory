---
id: RUN-2026-12-22-9-drafts-2
type: run
title: PRD-001 grill session 5, round 2 drafts, S5-14 to S5-31
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-9-transcript, RUN-2026-12-22-9-drafts, PRD-001, PRD-001-grill, RISK-001, MOD-001, DEC-002, DEC-005, DEC-017, DEC-024, DEC-030, DEC-033, DEC-034, DEC-048, DEC-049, DEC-050, DEC-051]
sources: [factory/runs/RUN-2026-12-22-9/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts.md, factory/runs/RUN-2026-12-22-10/grader.md, factory/runs/RUN-2026-12-22-11/grader.md, factory/runs/RUN-2026-12-22-12/grader.md, factory/runs/RUN-2026-12-22-8/sam-review.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, record/track-record.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 5, round 2 drafts, S5-14 to S5-31

Three grades failed red: RUN-2026-12-22-10 on DEC-048 to DEC-051, RUN-2026-12-22-11 on the PRD-001 set after session 5, and RUN-2026-12-22-12 on MOD-001. This round drafts every fix the first two ask, carries Sam Rivera's answer to G61 ("A", at low (0.4), in `sam-review.md`, part 2), sweeps the change log lines `--stale` lists and the STORY-009 class, and drafts choice A of the R13 question so a yes needs no second round. MOD-001 is not edited here: grill-me step 7 sends a change to its rules back to domain-model for a full walk, listed at the end.

Each before was matched once in its real file on 2026-12-22, or, where an edit says "after S5-n", once in the text that item leaves. The whole set was applied in order to two copies, one with choice A and one without; the checks below name every gate each raises. Nothing is applied to the real files.

- **Part A, the decision fixes and the sweep, S5-14 to S5-17.** RUN-2026-12-22-10's four findings and every change log line `--stale` lists.
- **Part B, G61, S5-18 to S5-24.** S5-18 is Amber: PRD-001 is approved, so it stays approved only on Sam Rivera's yes to these exact lines. Then DEC-052, RISK-001, the stories, STORY-009 AC7, the record and the transcript.
- **Part C, R13 choice A, S5-25 to S5-29.** Only if Sam Rivera answers A. S5-25 is Amber.
- **Part D, the confirmations, S5-30 and S5-31.** Asked only after the rest is applied: session 6's (on A), then session 5's, last.

When applied: each changed file's `updated` is already 2026-12-22; if the apply falls later, `updated` and the change log lines take that date. DEC-048 to DEC-053 and DEC-030 go to a grader only after the sessions they come from are confirmed, as grill-me step 7 now reads.

| File | Items (S5-) | Edits |
|---|---|---|
| `decisions/DEC-034-checkout-completes-at-an-edits-close.md` | 14 | 1 |
| `decisions/DEC-035-late-booking-shown-on-the-office-list.md` | 14 | 1 |
| `decisions/DEC-036-q11-gates-outfitter-accounts-in-the-pilot.md` | 14 | 1 |
| `decisions/DEC-037-adviser-reads-consumer-law-and-terms.md` | 14 | 1 |
| `decisions/DEC-038-office-tells-the-traveller-after-a-leaving.md` | 14 | 1 |
| `decisions/DEC-039-no-qualification-on-record-is-refused.md` | 14 | 1 |
| `decisions/DEC-040-award-scope-and-expiry.md` | 14 | 1 |
| `decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md` | 14 | 1 |
| `decisions/DEC-042-payout-on-a-leavers-departure.md` | 14 | 1 |
| `decisions/DEC-043-balance-after-a-leaving.md` | 14 | 1 |
| `decisions/DEC-044-booked-travellers-told-of-a-leaving.md` | 14 | 1 |
| `decisions/DEC-045-full-refund-before-a-guide-is-named.md` | 14 | 1 |
| `decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md` | 14 | 1 |
| `decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md` | 14 | 1 |
| `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` | 14, 16 | 5 |
| `decisions/DEC-049-two-guides-one-closure-each-count.md` | 14, 15 | 6 |
| `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md` | 14, 17 | 4 |
| `decisions/DEC-051-switch-to-close-applies-at-once.md` | 14, 19 | 4 |
| `record/track-record.md` | 15, 19, 26 | 4 |
| `prds/PRD-001-guide-calendar-sync.md` | 18, 25 | 14 |
| `decisions/DEC-052-checkout-completes-at-a-switchs-close.md` | 19 | 1 |
| `decisions/DEC-030-count-every-late-checkout.md` | 19 | 5 |
| `prds/RISK-001-guide-calendar-sync.md` | 20, 27 | 6 |
| `stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md` | 21, 28 | 2 |
| `stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md` | 21, 28 | 2 |
| `stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md` | 21, 28 | 2 |
| `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md` | 21, 28 | 2 |
| `stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md` | 22, 28 | 6 |
| `prds/PRD-001-grill.md` | 23, 29, 30, 31 | 12 |
| `factory/runs/RUN-2026-12-22-9/grill-transcript.md` | 24, 29 | 5 |
| `decisions/DEC-053-reopened-hold-can-be-paid.md` | 26 | 1 |
| `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md` | 28 | 1 |
| `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md` | 28 | 1 |
| `stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md` | 28 | 1 |
| `stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md` | 28 | 1 |
| `stories/STORY-018-record-that-a-guide-has-left.md` | 28 | 1 |
| `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` | 28 | 1 |

## The items

### Part A: the decision fixes and the sweep

#### S5-14. Change log lines that still wait on an apply

From: `--stale` on every decision; RUN-2026-12-22-10, finding 2.

Each drafted line still says its "To be carried in" line "becomes" "Carried in" "once they are applied", after the apply. For DEC-034 to DEC-046 a later line already records the yes, so the drafted line ends at its run, as the grader proposed. DEC-048 to DEC-051 gain the line the grader wrote, for the yes and Sam Rivera's change to S5-1 to S5-4. `--stale` also lists DEC-033's RUN-2026-12-21-7 line, "Waiting for Sam Rivera's yes", which the line two above it answers. Graded stays as each file has it: no claim moves.

DEC-034, the drafted line (`decisions/DEC-034-checkout-completes-at-an-edits-close.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G34, as a root decision of PRD-001 (D34). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G34, as a root decision of PRD-001 (D34).
```

DEC-035, the drafted line (`decisions/DEC-035-late-booking-shown-on-the-office-list.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G35, as a root decision of PRD-001 (D35). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G35, as a root decision of PRD-001 (D35).
```

DEC-036, the drafted line (`decisions/DEC-036-q11-gates-outfitter-accounts-in-the-pilot.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G36, as a root decision of PRD-001 (D36). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G36, as a root decision of PRD-001 (D36).
```

DEC-037, the drafted line (`decisions/DEC-037-adviser-reads-consumer-law-and-terms.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G37, as a root decision of PRD-001 (D37). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G37, as a root decision of PRD-001 (D37).
```

DEC-038, the drafted line (`decisions/DEC-038-office-tells-the-traveller-after-a-leaving.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G38, as a root decision of PRD-001 (D38). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G38, as a root decision of PRD-001 (D38).
```

DEC-039, the drafted line (`decisions/DEC-039-no-qualification-on-record-is-refused.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G39, as a root decision of PRD-001 (D39). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G39, as a root decision of PRD-001 (D39).
```

DEC-040, the drafted line (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G40, as a root decision of PRD-001 (D40). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G40, as a root decision of PRD-001 (D40).
```

DEC-041, the drafted line (`decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G41, as a root decision of PRD-001 (D41). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G41, as a root decision of PRD-001 (D41).
```

DEC-042, the drafted line (`decisions/DEC-042-payout-on-a-leavers-departure.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G43, as a root decision of PRD-001 (D42). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G43, as a root decision of PRD-001 (D42).
```

DEC-043, the drafted line (`decisions/DEC-043-balance-after-a-leaving.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G44, as a root decision of PRD-001 (D43). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G44, as a root decision of PRD-001 (D43).
```

DEC-044, the drafted line (`decisions/DEC-044-booked-travellers-told-of-a-leaving.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G45, as a root decision of PRD-001 (D44). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G45, as a root decision of PRD-001 (D44).
```

DEC-045, the drafted line (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G46, as a root decision of PRD-001 (D45). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G46, as a root decision of PRD-001 (D45).
```

DEC-046, the drafted line (`decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md`):

Before:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G47, as a root decision of PRD-001 (D46). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G47, as a root decision of PRD-001 (D46).
```

DEC-033, the RUN-2026-12-21-7 line (`decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`):

Before:

```text
- 2026-12-21: reworked in RUN-2026-12-21-7 on Sam Rivera's Change in `factory/runs/RUN-2026-12-21-7/sam-review.md`. The Confidence cell is now Sam Rivera's words: it names DEC-001 and DEC-002 and gives movers the tagging can read. Sam Rivera's answers to the two open questions are recorded under The research slot and after the clash rulings, so the Open questions section is gone and the status line no longer reads open. DEC-001's signing, applied the same day on Sam Rivera's yes, now shows in the Decision, the context line on DEC-001's sign-off and the log reading. `sam-review.md` added to `sources`. Evidence share recounted: 38 of 57, 0.67. Not graded. Waiting for Sam Rivera's yes on the whole file.
```

After:

```text
- 2026-12-21: reworked in RUN-2026-12-21-7 on Sam Rivera's Change in `factory/runs/RUN-2026-12-21-7/sam-review.md`. The Confidence cell is now Sam Rivera's words: it names DEC-001 and DEC-002 and gives movers the tagging can read. Sam Rivera's answers to the two open questions are recorded under The research slot and after the clash rulings, so the Open questions section is gone and the status line no longer reads open. DEC-001's signing, applied the same day on Sam Rivera's yes, now shows in the Decision, the context line on DEC-001's sign-off and the log reading. `sam-review.md` added to `sources`. Evidence share recounted: 38 of 57, 0.67. Not graded. Sam Rivera's yes on the whole file followed, in the line two above.
```

DEC-048, change log, new top line (`decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: applied in RUN-2026-12-22-9 on Sam Rivera's yes, with the full stop in The choice on Sam Rivera's change to S5-1, applied in Sam Rivera's words; "To be carried in" now reads "Carried in".

```

DEC-048, the drafted line (`decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`):

Before:

```text
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G57, as a root decision of PRD-001 (D50), from MOD-001 R10 and Sam Rivera's answer in RUN-2026-12-22-8. Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G57, as a root decision of PRD-001 (D50), from MOD-001 R10 and Sam Rivera's answer in RUN-2026-12-22-8.
```

DEC-049, change log, new top line (`decisions/DEC-049-two-guides-one-closure-each-count.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: applied in RUN-2026-12-22-9 on Sam Rivera's yes, with the full stop in The choice on Sam Rivera's change to S5-2, applied in Sam Rivera's words; "To be carried in" now reads "Carried in".

```

DEC-049, the drafted line (`decisions/DEC-049-two-guides-one-closure-each-count.md`):

Before:

```text
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G58, as a root decision of PRD-001 (D51), from MOD-001 R11 and Sam Rivera's answer in RUN-2026-12-22-8. Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G58, as a root decision of PRD-001 (D51), from MOD-001 R11 and Sam Rivera's answer in RUN-2026-12-22-8.
```

DEC-050, change log, new top line (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: applied in RUN-2026-12-22-9 on Sam Rivera's yes, with the full stop in The choice on Sam Rivera's change to S5-3, applied in Sam Rivera's words; "To be carried in" now reads "Carried in".

```

DEC-050, the drafted line (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G59, as a root decision of PRD-001 (D52), from MOD-001 R12 and Sam Rivera's answer in RUN-2026-12-22-8. Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G59, as a root decision of PRD-001 (D52), from MOD-001 R12 and Sam Rivera's answer in RUN-2026-12-22-8.
```

DEC-051, change log, new top line (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: applied in RUN-2026-12-22-9 on Sam Rivera's yes, with the full stop in The choice on Sam Rivera's change to S5-4, applied in Sam Rivera's words; "To be carried in" now reads "Carried in".

```

DEC-051, the drafted line (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G60, as a root decision of PRD-001 (D53), from MOD-001 R14 and Sam Rivera's answer in RUN-2026-12-22-8. Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

After:

```text
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G60, as a root decision of PRD-001 (D53), from MOD-001 R14 and Sam Rivera's answer in RUN-2026-12-22-8.
```

#### S5-15. DEC-049 at low (0.4)

From: RUN-2026-12-22-10, finding 1 (major).

The two-guide case DEC-049 decides exists only through DEC-017 (row 9, a departure can name two guides) and DEC-005 (D4, a named guide's busy time closes it), each low (0.4), and the cell named neither. Medium (0.5) was your R11 figure, so the change is yours to say yes to. MOD-001 R11's figure goes to domain-model.

Frontmatter, links (`decisions/DEC-049-two-guides-one-closure-each-count.md`):

Before:

```text
links: [PRD-001, DEC-002, DEC-029, DEC-032]
```

After:

```text
links: [PRD-001, DEC-002, DEC-005, DEC-017, DEC-029, DEC-032]
```

Decision, status line (`decisions/DEC-049-two-guides-one-closure-each-count.md`):

Before:

```text
Status: held · confidence medium (0.5) · check date 2027-06-30
```

After:

```text
Status: held · confidence low (0.4) · check date 2027-06-30
```

Output contract, Confidence (`decisions/DEC-049-two-guides-one-closure-each-count.md`):

Before:

```text
| Confidence | Medium (0.5), no higher than DEC-029 (0.5), whose count per closure it reads for each guide, or DEC-032 (0.5), whose one mark it shares; Sam Rivera gave D26 (DEC-029) as its floor. The offices' answers at the week-six read would lower it, or raise it no higher than DEC-029 and DEC-032 allow. [I] |
```

After:

```text
| Confidence | Low (0.4), no higher than DEC-017 (0.4), whose row 9 lets a departure name two guides, or DEC-005 (0.4), whose D4 makes a named guide's busy time close it; DEC-029 (0.5), whose count per closure it reads for each guide, and DEC-032 (0.5), whose one mark it shares, hold above it, and Sam Rivera gave D26 (DEC-029) as its floor. Q11's read of the pilot outfitter accounts, then the offices' answers at the week-six read, would lower it, or raise it no higher than DEC-017 and DEC-005 allow. [I] |
```

Change log, new top line (`decisions/DEC-049-two-guides-one-closure-each-count.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Status, Confidence and links: low (0.4), no higher than DEC-017 or DEC-005, each 0.4, on which its two-guide case rests, from RUN-2026-12-22-10, finding 1; DEC-005 and DEC-017 join links; round 2 of RUN-2026-12-22-9, on Sam Rivera's yes.

```

Track record, DEC-049 row (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-049 | A closure two pilot guides' busy times make joins the first count of each, with one mark, so one guide's firm time marks it for both | medium (0.5) | 2027-06-30 | open | RUN-2026-12-22-9; PRD-001 D51, grill session 5, G58, from MOD-001 R11 |
```

After:

```text
| 2026-12-22 | grill-me | DEC-049 | A closure two pilot guides' busy times make joins the first count of each, with one mark, so one guide's firm time marks it for both | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-9; PRD-001 D51, grill session 5, G58, from MOD-001 R11 |
```

#### S5-16. DEC-048's check date

From: RUN-2026-12-22-10, finding 3.

Q3 says how soon a broken feed is reported to the guide, not how long it stays broken. The trade lasts until a read works, so Q3 gives the least it lasts, and feed status by guide at week six gives how long it lasted.

Decision, status line (`decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`):

Before:

```text
Status: held · confidence medium (0.5) · check date 2027-03-05
```

After:

```text
Status: held · confidence medium (0.5) · check date 2027-03-05, then 2027-06-30
```

Output contract, Check date (`decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`):

Before:

```text
| Check date | 2027-03-05: the engineering estimate (PRD-001 Q3), read for how long a broken feed stays unread before the guide is told, which is how long this trade lasts; no booking record shows a departure that took no booking. |
```

After:

```text
| Check date | 2027-03-05: the engineering estimate (PRD-001 Q3), read for how soon a broken feed is reported to the guide, the least this trade lasts; then 2027-06-30: feed status by guide for each pilot feed, read at the week-six read for how long each stayed unreadable after the guide was told, as DEC-011 reads company feeds, which is how long the trade lasted. The guide mends their own feed; an outfitter's company feed is mended by the office alone (who may change it, row 6; D10). No booking record shows a departure that took no booking. |
```

Change log, new top line (`decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Check date: Q3 for how soon the guide is told, the least the trade lasts, then feed status by guide at 2027-06-30 for how long pilot feeds stayed broken, as DEC-011 reads, from RUN-2026-12-22-10, finding 3; round 2 of RUN-2026-12-22-9, on Sam Rivera's yes.

```

#### S5-17. DEC-050's links

From: RUN-2026-12-22-10, finding 4.

Every root decision links the verdict its PRD honours; DEC-048, DEC-049 and DEC-051 do.

Frontmatter, links (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
links: [PRD-001, DEC-014, DEC-017, DEC-041]
```

After:

```text
links: [PRD-001, DEC-002, DEC-014, DEC-017, DEC-041]
```

Change log, new top line (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: links gain DEC-002, the verdict PRD-001 honours, from RUN-2026-12-22-10, finding 4; round 2 of RUN-2026-12-22-9, on Sam Rivera's yes.

```

### Part B: G61

#### S5-18. Amber: G61's lines in PRD-001

From: RUN-2026-12-22-11, finding 1 (major); your answer to G61 in `sam-review.md`, part 2.

Your answer A: a checkout under way at a switch's close completes, its booking is a clash, and it joins D28's count and Q12. Rule 4's last sentence names the switch; D28, Q12 and the booking records line in Dependencies count it; D53 no longer waits on G61; D54 records your answer and, as you asked, says the held seat at a switch's close is already refused. Related names the root decisions to DEC-052. Shown before and after as an amend-approved-artifact: a yes covers only these lines.

Rules, rule 4 (whole line) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, or an edit to the departure (rule 2), closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34).
```

After:

```text
4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).
```

Dependencies, booking records (whole line) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- **Where the other sale was made**, recorded by support for every double-booking among pilot guides (DEC-002-C9), with a mark where the clash came from a departure running past the trip's length (PRD-001 D1), and a mark where a checkout had started before the read closed the departure (PRD-001 D6). Makes the diagnostic row measurable and counts overruns and mid-checkout clashes that became double-bookings. Waypoint's own booking records count every checkout that completed after a read or an edit closed its departure, whether or not it became a double-booking (PRD-001 D28, D34); whether they keep when each departure closed is open (Q12).
```

After:

```text
- **Where the other sale was made**, recorded by support for every double-booking among pilot guides (DEC-002-C9), with a mark where the clash came from a departure running past the trip's length (PRD-001 D1), and a mark where a checkout had started before the read closed the departure (PRD-001 D6). Makes the diagnostic row measurable and counts overruns and mid-checkout clashes that became double-bookings. Waypoint's own booking records count every checkout that completed after its departure closed on a read, an edit or the office's switch to close, whether or not it became a double-booking (PRD-001 D28, D34, D54); whether they keep when each departure closed is open (Q12).
```

Open questions, Q12 (whole row) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
| Q12 | Do Waypoint's booking records keep when each departure closed, by a read, by an edit to it or by a guide's leaving? | D28's count of checkouts completed after a read or an edit closed their departure (PRD-001 D34), and the booking records line in Dependencies; DEC-025's check date, which reads checkouts completed after a guide's leaving closed theirs; the mark on the office's list for a booking made after a leaving's close (PRD-001 D35); if the records do not keep it, it is built before the pilot | Sam Rivera, with the engineering lead | 2027-02-26, as Q6, so a missing record can be built before the pilot | low (0.4): no file says what the booking records keep |
```

After:

```text
| Q12 | Do Waypoint's booking records keep when each departure closed, by a read, by an edit to it, by the office's switch to close or by a guide's leaving? | D28's count of checkouts completed after their departure closed on a read, an edit or the office's switch to close (PRD-001 D34, D54), and the booking records line in Dependencies; DEC-025's check date, which reads checkouts completed after a guide's leaving closed theirs; the mark on the office's list for a booking made after a leaving's close (PRD-001 D35); if the records do not keep it, it is built before the pilot | Sam Rivera, with the engineering lead | 2027-02-26, as Q6, so a missing record can be built before the pilot | low (0.4): no file says what the booking records keep |
```

Decisions, D28 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D28 · A clash is rule 4's meaning, a booking or a held seat on a departure a busy time overlaps, and, after a guide leaves, a held seat on a departure rule 11 closes (D21) or a booking completed on it after that close (D35); Waypoint's booking records also count every checkout that completed after a read or an edit closed its departure (D34).**
```

After:

```text
**PRD-001 D28 · A clash is rule 4's meaning, a booking or a held seat on a departure a busy time overlaps, and, after a guide leaves, a held seat on a departure rule 11 closes (D21) or a booking completed on it after that close (D35); Waypoint's booking records also count every checkout that completed after its departure closed on a read, an edit or the office's switch to close (D34, D54).**
```

Decisions, D53 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R14, recorded in grill session 5, G60, states and timing, rule 3, row 3 and DEC-002-C1, in Sam Rivera's words: "When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does. STORY-010 AC8 and E15 gain this line." [E: Sam Rivera, 2026-12-22] Whether a checkout under way at such a close completes is G61, still open.
```

After:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R14, recorded in grill session 5, G60, states and timing, rule 3, row 3 and DEC-002-C1, in Sam Rivera's words: "When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does. STORY-010 AC8 and E15 gain this line." [E: Sam Rivera, 2026-12-22] A checkout under way at such a close completes, as G61 settled (D54).
```

Decisions, D54 (new, after D53) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Status: held. Root decision: `decisions/DEC-051-switch-to-close-applies-at-once.md`.

## Change log
```

After:

```text
Status: held. Root decision: `decisions/DEC-051-switch-to-close-applies-at-once.md`.

**PRD-001 D54 · A checkout already started when the office's switch to close (D53) closes a departure completes, and its booking is a clash under rule 4, as D6 has it for a read and D34 for an edit; a switch's close joins D28's count and Q12.**
Why: stopping a checkout part way would change the payment flow, which DEC-002 criterion 4, D6 and D34 keep. [I] A seat held before a switch's close needs no new line: rule 4 refuses payment for a seat held before the close wherever rules 2 and 3 close a departure, and D53's close is a rule 3 close (D21), as Sam Rivera said at G61. [I]
Who and when: Sam Rivera, 2026-12-22, in writing, grill session 5, G61, states and timing, rules 3 and 4, D34 and D53, a branch the session's gap lens walk raised, in Sam Rivera's words: "A. It completes, and its booking is a clash under rule 4, as D6 has it for a read and D34 for an edit. It joins D28's count and Q12." [E: Sam Rivera, 2026-12-22]
Turned down: leave rule 4 as it reads and let engineering say what today's build does, under Q3 (leaves a switch's checkout unwritten); stop the checkout (changes the payment flow, turned down at D6 and D34).
Status: held, open: Q12. Root decision: `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`.

## Change log
```

Related, grill record (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-047 in `decisions/`, DEC-010 superseded by DEC-014
```

After:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-052 in `decisions/`, DEC-048 to DEC-052 at draft until their grade, DEC-010 superseded by DEC-014
```

Change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 4, Dependencies, Q12, Decisions D28, D53 and D54 (new) and Related: a checkout already started when the office's switch to close closes a departure completes, and its booking is a clash under rule 4; a switch's close joins D28's count and Q12; a seat held before it is refused as rule 4 already reads (D54); D53 no longer waits on G61; Related names DEC-048 to DEC-052; the evidence share is recounted, 112 cited, 105 inferred and 11 assumed, 0.49, as it was. Grill session 5, G61, round 2 of RUN-2026-12-22-9, amend-approved-artifact, on Sam Rivera's yes.

```

#### S5-19. DEC-052, and the decisions G61 widens

From: Your answer to G61; grill-me step 7 (root decisions); RUN-2026-12-22-11, finding 1.

G61 gets its own root decision, not a line in DEC-051. DEC-051 decides when a switch closes a departure; DEC-052 decides what happens to a checkout at that close, as DEC-034 did apart from DEC-023 for an edit. It touches criterion 4's payment flow line, and folding it into DEC-051 would change a file awaiting its grade. DEC-051 drops its G61 sentence. DEC-030's count takes a switch's close, as session 4 widened it for an edit, so DEC-030 goes back to graded none until its re-grade. Figures: DEC-052 at low (0.4), as you set it.

New file, `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`:

```text
---
id: DEC-052
type: decision
title: A checkout under way at a switch's close completes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-030, DEC-034, DEC-051]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-034-checkout-completes-at-an-edits-close.md, decisions/DEC-051-switch-to-close-applies-at-once.md, factory/runs/RUN-2026-12-22-9/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts-2.md]
evidence: 0.42
updated: 2026-12-22
graded: none
light: amber
---

# A checkout under way at a switch's close completes

## Decision

A checkout already started when the office's switch from keep open to close (PRD-001 D53) closes a departure completes, and its booking is a clash under rule 4, as PRD-001 D6 has it for a read's close and D34 for an edit's. Waypoint's booking records count it with the checkouts completed after a read's or an edit's close (D28), and PRD-001 Q12 asks whether they keep when a switch closed each departure. A seat held before a switch's close is refused as rule 4 already reads, with no new line.

Decided by Sam Rivera, 2026-12-22, in writing (`factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2), recorded in PRD-001's grill session 5, G61, states and timing, a branch the session's gap lens walk raised. Carried in PRD-001 D54, rule 4's last sentence, Dependencies, Q12 and D28.

Status: held, open: Q12 · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-034 lets a checkout already started complete when an edit closes the departure, as D6 does for a read, because stopping it part way would change the payment flow. [E: decisions/DEC-034-checkout-completes-at-an-edits-close.md]
- DEC-051 makes a switch from keep open to close, over a held busy time, close the departure at once, as an edit does. [E: decisions/DEC-051-switch-to-close-applies-at-once.md]
- A switch closes a departure against the busy times already held, as an edit does, so DEC-034's reason reaches it, though rule 4's words named only a read and an edit. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | It completes, and its booking is a clash under rule 4; a switch's close joins D28's count and Q12 | That checkout's seat sells on a departure the office chose to close, until the guide or office settles the clash [I] |
| B | Rule 4 stays as it reads, and engineering says what today's build does, under Q3 | A switch's checkout left unwritten until the estimate [I] |
| C | The checkout is stopped | The untouched payment flow D6 and D34 keep [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2: "A. It completes, and its booking is a clash under rule 4, as D6 has it for a read and D34 for an edit. It joins D28's count and Q12." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G61, rule 4's last sentence read: "A checkout already started when a read, or an edit to the departure (rule 2), closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34)." [E: factory/runs/RUN-2026-12-22-9/drafts-2.md] |
| Trade-off | That checkout's seat can sell on a departure the office chose to close, and the clash is settled as after a read's or an edit's close. [I] |
| Confidence | Low (0.4), no higher than DEC-051 (0.4), whose close it follows, or DEC-034 (0.4), whose reason it applies, as Sam Rivera set at G61; DEC-030 (0.4), whose count it widens, and PRD-001 Q12 (0.4), which asks whether booking records keep a switch's close, sit at the same figure. The week-six count would lower it, or raise it no higher than DEC-051 and DEC-034 allow. [I] |
| Check date | 2027-06-30: Waypoint's booking records, read at week six for checkouts completed after a switch to close closed their departure, as D28 reads them after a read's or an edit's close; this assumes the records keep when a switch closed each departure, which PRD-001 Q12 asks [A]. |

## Change log

- 2026-12-22: written in round 2 of RUN-2026-12-22-9 from PRD-001's grill session 5, G61, as a root decision of PRD-001 (D54), on Sam Rivera's yes. It says "Carried in" from the start, since it goes in only with the lines it names.
```

DEC-051, Decision (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R14 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G60, states and timing. Carried in PRD-001 D53, rule 3's fourth sentence, and STORY-010 AC8, E15 and E23. Whether a checkout under way at such a close completes is G61, still open.
```

After:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R14 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G60, states and timing. Carried in PRD-001 D53, rule 3's fourth sentence, and STORY-010 AC8, E15 and E23. A checkout under way at such a close completes, as G61 settled (PRD-001 D54; `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`).
```

Change log, new top line (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision: a checkout under way at a switch's close completes, as G61 settled (PRD-001 D54, DEC-052), in place of "is G61, still open"; round 2 of RUN-2026-12-22-9, on Sam Rivera's yes.

```

DEC-030, Decision (`decisions/DEC-030-count-every-late-checkout.md`):

Before:

```text
A clash is rule 4's meaning: a booking or a held seat on a departure that a busy time from a connected feed overlaps; after a guide leaves, a held seat on a departure rule 11 closes is a clash too (`decisions/DEC-024-held-seat-refused-at-close.md`), and so is a booking a checkout under way completes after that close, marked as made after it (`decisions/DEC-035-late-booking-shown-on-the-office-list.md`). A clash is counted as a double-booking only if the guide cancels the booking for the reason "already booked elsewhere". Waypoint's own booking records count every checkout that completed after a read or an edit closed its departure (`decisions/DEC-034-checkout-completes-at-an-edits-close.md`), whether or not it became a double-booking; support's record keeps those that did. The glossary gains a Clash row, and "clash" leaves the Double-booking row's heard words.
```

After:

```text
A clash is rule 4's meaning: a booking or a held seat on a departure that a busy time from a connected feed overlaps; after a guide leaves, a held seat on a departure rule 11 closes is a clash too (`decisions/DEC-024-held-seat-refused-at-close.md`), and so is a booking a checkout under way completes after that close, marked as made after it (`decisions/DEC-035-late-booking-shown-on-the-office-list.md`). A clash is counted as a double-booking only if the guide cancels the booking for the reason "already booked elsewhere". Waypoint's own booking records count every checkout that completed after its departure closed on a read, an edit or the office's switch to close (`decisions/DEC-034-checkout-completes-at-an-edits-close.md`, `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`), whether or not it became a double-booking; support's record keeps those that did. The glossary gains a Clash row, and "clash" leaves the Double-booking row's heard words.
```

DEC-030, Confidence (`decisions/DEC-030-count-every-late-checkout.md`):

Before:

```text
| Confidence | Low (0.4), no higher than PRD-001 Q12 (0.4), which asks the booking records assumption it rests on, DEC-024 (0.4), whose held-seat clash its Decision carries, or DEC-035 (0.4), whose late-booking clash its Decision carries; DEC-034 (0.4), whose edit close its count takes, names this decision as its own cap, so it adds no cap here; DEC-007's own reason holds at 0.6. Q12's answer by 2027-02-26 would lower it, or raise it no higher than DEC-024 and DEC-035 allow, or, if the records must be built first, leave it until they are. [I] |
```

After:

```text
| Confidence | Low (0.4), no higher than PRD-001 Q12 (0.4), which asks the booking records assumption it rests on, DEC-024 (0.4), whose held-seat clash its Decision carries, or DEC-035 (0.4), whose late-booking clash its Decision carries; DEC-034 (0.4) and DEC-052 (0.4), whose edit and switch closes its count takes, name this decision as their own cap, so they add no cap here; DEC-007's own reason holds at 0.6. Q12's answer by 2027-02-26 would lower it, or raise it no higher than DEC-024 and DEC-035 allow, or, if the records must be built first, leave it until they are. [I] |
```

DEC-030, frontmatter links (`decisions/DEC-030-count-every-late-checkout.md`):

Before:

```text
links: [PRD-001, DEC-002, DEC-007, DEC-024, DEC-034, DEC-035]
```

After:

```text
links: [PRD-001, DEC-002, DEC-007, DEC-024, DEC-034, DEC-035, DEC-052]
```

DEC-030, frontmatter graded (`decisions/DEC-030-count-every-late-checkout.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Change log, new top line (`decisions/DEC-030-count-every-late-checkout.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision and Confidence: the count takes the office's switch to close too (PRD-001 D54), from grill session 5, G61, round 2 of RUN-2026-12-22-9, on Sam Rivera's yes; DEC-052 joins links. Graded none until its re-grade.

```

Track record, row appended (`record/track-record.md`):

Before:

```text
| 2026-12-22 | verify-before-send | PRD-001, PRD-001-grill, RISK-001, the track record and STORY-001, 002, 003, 004, 006, 007, 009, 010, 011, 012, 013, 014, 016 and 019 | Fail at grill (session 5): three majors (G61 open and Sam Rivera's written answers to G61 and the floors question not carried into the record or PRD-001, session 5 not confirmed; STORY-009 AC7 still lifts a close at once after an edit while its feed is broken, against D50; STORY-003 and STORY-019 pushed to nine criteria and STORY-010 further past 400 words with no re-cut listed) and one minor (the session 5 header leaves rules 4 and 6 out of the lens walk); all 41 numbers traced, the 4 quotes of Sam Rivera word for word, evidence shares confirmed, rules 2 and 3 quoted whole in 14 stories match | high | 2026-12-23 | open | RUN-2026-12-22-11 |
```

After:

```text
| 2026-12-22 | verify-before-send | PRD-001, PRD-001-grill, RISK-001, the track record and STORY-001, 002, 003, 004, 006, 007, 009, 010, 011, 012, 013, 014, 016 and 019 | Fail at grill (session 5): three majors (G61 open and Sam Rivera's written answers to G61 and the floors question not carried into the record or PRD-001, session 5 not confirmed; STORY-009 AC7 still lifts a close at once after an edit while its feed is broken, against D50; STORY-003 and STORY-019 pushed to nine criteria and STORY-010 further past 400 words with no re-cut listed) and one minor (the session 5 header leaves rules 4 and 6 out of the lens walk); all 41 numbers traced, the 4 quotes of Sam Rivera word for word, evidence shares confirmed, rules 2 and 3 quoted whole in 14 stories match | high | 2026-12-23 | open | RUN-2026-12-22-11 |
| 2026-12-22 | grill-me | DEC-052 | A checkout already started when the office's switch to close closes a departure completes, and its booking is a clash under rule 4; a switch's close joins D28's count and Q12 | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-9, round 2; PRD-001 D54, grill session 5, G61, from the gap lens walk |
```

#### S5-20. G61 in RISK-001

From: Grill-me step 7 (a PRD change re-reads the risk register); RUN-2026-12-22-11, finding 1.

The header's checkout line and F18's held seat name a switch's close beside an edit's, and R21's control says a switch's checkout completes the same way (D54). R4 reads a read's close only and stays. Risk, likelihood and impact words stay as the lenses rated them, for the next review.

Header, the checkout line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
  - A checkout under way at an edit's close completes and is a clash under rule 4, and a booking completed after a leaving's close shows on the office's list, marked as made after the close (Rules 4 and 11; PRD-001 D34, D35). [E: prds/PRD-001-guide-calendar-sync.md]
```

After:

```text
  - A checkout under way at an edit's close or the office's switch to close completes and is a clash under rule 4, and a booking completed after a leaving's close shows on the office's list, marked as made after the close (Rules 4 and 11; PRD-001 D34, D35, D54). [E: prds/PRD-001-guide-calendar-sync.md]
```

F18 (whole row) (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| F18 Paying for a seat held before a read, an edit or a guide's leaving closes the departure is refused as a new booking; the held seat shows as a clash, and the guide, not Waypoint, tells the traveller, or the office does after a guide's leaving | promise | Rules 4 and 11; PRD-001 D21, D38 | legal and risk, operations |
```

After:

```text
| F18 Paying for a seat held before a read, an edit, the office's switch to close or a guide's leaving closes the departure is refused as a new booking; the held seat shows as a clash, and the guide, not Waypoint, tells the traveller, or the office does after a guide's leaving | promise | Rules 4 and 11; PRD-001 D21, D38, D54 | legal and risk, operations |
```

R21, control (whole row) (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| R21 | A checkout under way when an edit to a departure closes it on a busy time already held completes, and its booking is a clash under rule 4, shown to the guide and, on an outfitter account, the office (D34); the traveller has paid a deposit for a time the guide has sold elsewhere until the guide settles the clash, and the booking is counted with D28's late checkouts only if the booking records keep when an edit closed each departure (Q12) | F17; Rule 2; PRD-001 D20; Rule 4; PRD-001-grill, session 2, Assumptions now on the record | Medium [I]: two actions at once, a checkout open as an edit is saved onto a busy time; checkouts are common, 3,420 started in the week of 23 November [E: signals/2026-11-30-booking-funnel.csv], but no file says how often departures are edited | High [E: signals/2026-11-24-support-thread-export.md]: a deposit held for a seat the guide cannot run, as the six double-bookings in November were, each ending in a refund, £440 in all | PRD-001 rule 4 (D34; `decisions/DEC-034-checkout-completes-at-an-edits-close.md`): a checkout under way when an edit closes the departure completes and its booking is a clash under rule 4, and D28's count and Q12 take an edit's close | Taken in grill session 4 (GS4-1, PRD-001 D34), in rule 4 beside D6's clause rather than in rule 2; nothing further proposed | Sam Rivera | 2027-02-26 | low (0.4): no file says how often departures are edited or how long a checkout lasts, and Q12 (0.4) holds the count; the engineering read of today's checkout settles the control |
```

After:

```text
| R21 | A checkout under way when an edit to a departure closes it on a busy time already held completes, and its booking is a clash under rule 4, shown to the guide and, on an outfitter account, the office (D34); the traveller has paid a deposit for a time the guide has sold elsewhere until the guide settles the clash, and the booking is counted with D28's late checkouts only if the booking records keep when an edit closed each departure (Q12) | F17; Rule 2; PRD-001 D20; Rule 4; PRD-001-grill, session 2, Assumptions now on the record | Medium [I]: two actions at once, a checkout open as an edit is saved onto a busy time; checkouts are common, 3,420 started in the week of 23 November [E: signals/2026-11-30-booking-funnel.csv], but no file says how often departures are edited | High [E: signals/2026-11-24-support-thread-export.md]: a deposit held for a seat the guide cannot run, as the six double-bookings in November were, each ending in a refund, £440 in all | PRD-001 rule 4 (D34; `decisions/DEC-034-checkout-completes-at-an-edits-close.md`): a checkout under way when an edit closes the departure completes and its booking is a clash under rule 4, and D28's count and Q12 take an edit's close; a checkout under way at the office's switch to close completes the same way (D54) | Taken in grill session 4 (GS4-1, PRD-001 D34), in rule 4 beside D6's clause rather than in rule 2; nothing further proposed | Sam Rivera | 2027-02-26 | low (0.4): no file says how often departures are edited or how long a checkout lasts, and Q12 (0.4) holds the count; the engineering read of today's checkout settles the control |
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · RUN-2026-12-22-9, round 2, PRD-001's grill session 5, G61, on Sam Rivera's yes: the header's checkout line, F18 and R21's control name the office's switch to close beside an edit's (PRD-001 D54); risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

#### S5-21. Stories that quote rule 4 whole

From: Grill-me step 7 (every story quoting a changed rule re-quotes it).

STORY-004, STORY-007, STORY-015 and STORY-016 quote rule 4 whole; each takes its new last sentence word for word. No criterion changes: D54's criteria go to prd-to-stories, as D34's did in session 4, since STORY-016, their home beside D6's, is already past 400 words.

STORY-004, Constraints, Rule 4 (whole row) (`stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`):

Before:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, or an edit to the departure (rule 2), closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34).” | the guide's part; the office's part: STORY-016 |
```

After:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the guide's part; the office's part: STORY-016 |
```

STORY-007, Constraints, Rule 4 (whole row) (`stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`):

Before:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, or an edit to the departure (rule 2), closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34).” | the first sentence, through the grill line (AC6, E6); Home: STORY-004 |
```

After:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the first sentence, through the grill line (AC6, E6); Home: STORY-004 |
```

STORY-015, Constraints, Rule 4 (whole row) (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, or an edit to the departure (rule 2), closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34).” | its second sentence's clause on paying for a seat held before the close (AC3, E5); the rest: Home: STORY-004 and STORY-016 |
```

After:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | its second sentence's clause on paying for a seat held before the close (AC3, E5); the rest: Home: STORY-004 and STORY-016 |
```

STORY-016, Constraints, Rule 4 (whole row) (`stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`):

Before:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, or an edit to the departure (rule 2), closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34).” | the outfitter part of its second and third sentences; Home: STORY-004 |
```

After:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the outfitter part of its second and third sentences; Home: STORY-004 |
```

#### S5-22. STORY-009 AC7, with E12, E13 and its test

From: RUN-2026-12-22-11, finding 2 (major); the sweep of the STORY-009 class.

AC7 lifted an undecided departure's close at once after an edit, with no feed condition, so a broken feed's close would lift on an edit, against D50. It now lifts at once only while the feed can be read, and stays closed until a read works when it cannot, citing D50; E12 says its feed can be read, E13 is the broken feed's case, and the first test names both. The sweep found no other criterion that lifts a close at once with no feed condition (see the sweep below).

Acceptance criteria, AC7 (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
- [ ] @STORY-009 @AC7 Given an undecided departure a busy time closed, When "the busy time ends or is removed in the external calendar", or an edit ends the overlap, Then "the departure opens again at the next read, unless the guide closed it by hand", after an edit at once; a failed read reopens nothing (Rule 6) and only the office reopens an outfitter hand close (Rule 13). (PRD-001: Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence, Home: STORY-003; Rule 6, first sentence; Rule 13; Rule 2, third sentence; D20; DEC-020 call 12; source check incomplete: DEC-020 not read) open: Q10
```

After:

```text
- [ ] @STORY-009 @AC7 Given an undecided departure a busy time closed, When "the busy time ends or is removed in the external calendar", or an edit ends the overlap, Then "the departure opens again at the next read, unless the guide closed it by hand", after an edit at once while its feed can be read, and "the departure stays closed until a read works" after an edit while it cannot; a failed read reopens nothing (Rule 6) and only the office reopens an outfitter hand close (Rule 13). (PRD-001: Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence, Home: STORY-003; Rule 6, first sentence; Rule 13; Rule 2, third sentence; D20; D50; DEC-020 call 12; source check incomplete: DEC-020 not read) open: Q10
```

Examples, E12 (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| E12 | AC7 | E6's departure, closed by its busy time 10:00 to 11:00 and by nothing else | The office moves the start to 11:30, so the trip runs to 15:30 | Open again at once, before the next read. open: Q10 | PRD-001: Rule 3, Rule 2, D20; copied: the busy time, from E6; illustrative: the new start; calculated: 11:30 + 4 hours = 15:30 |
```

After:

```text
| E12 | AC7 | E6's departure, closed by its busy time 10:00 to 11:00 and by nothing else, from a feed that can be read | The office moves the start to 11:30, so the trip runs to 15:30 | Open again at once, before the next read. open: Q10 | PRD-001: Rule 3, Rule 2, D20, D50; copied: the busy time, from E6; illustrative: the new start; calculated: 11:30 + 4 hours = 15:30 |
```

Examples, E13 (appended after E12) (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| E12 | AC7 | E6's departure, closed by its busy time 10:00 to 11:00 and by nothing else, from a feed that can be read | The office moves the start to 11:30, so the trip runs to 15:30 | Open again at once, before the next read. open: Q10 | PRD-001: Rule 3, Rule 2, D20, D50; copied: the busy time, from E6; illustrative: the new start; calculated: 11:30 + 4 hours = 15:30 |
```

After:

```text
| E12 | AC7 | E6's departure, closed by its busy time 10:00 to 11:00 and by nothing else, from a feed that can be read | The office moves the start to 11:30, so the trip runs to 15:30 | Open again at once, before the next read. open: Q10 | PRD-001: Rule 3, Rule 2, D20, D50; copied: the busy time, from E6; illustrative: the new start; calculated: 11:30 + 4 hours = 15:30 |
| E13 | AC7 | E12's departure, but its feed cannot be read since 09:00 | The office moves the start to 11:30, so the trip runs to 15:30 | Stays closed; at the first read that works, 10:00 to 11:00 no longer overlaps 11:30 to 15:30, and it opens. open: Q10 | PRD-001: Rule 3, Rule 2, third sentence, D50; Rule 6; copied: the busy time and the new start, from E12; illustrative: the time the feed fails; calculated: 11:30 + 4 hours = 15:30 |
```

Build brief, Must hold, AC7 (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
- AC7, E8, E12: Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence; Rule 6; Rule 13; Rule 2, third sentence; D20; DEC-020 call 12; open: Q10; source check incomplete: DEC-020 not read
```

After:

```text
- AC7, E8, E12, E13: Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence; Rule 6; Rule 13; Rule 2, third sentence; D20; D50; DEC-020 call 12; open: Q10; source check incomplete: DEC-020 not read
```

Build brief, First tests, the edit test (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| Unit | STORY-009 AC5: an edit judges an undecided departure's overlap again at once | AC5, AC7, E11, E12 | E11 left open, or E12 left closed, until the next read | A departure the office has chosen for (STORY-010 AC2, AC3, AC7); a hand close (STORY-014) |
```

After:

```text
| Unit | STORY-009 AC5: an edit judges an undecided departure's overlap again at once, and keeps a broken feed's close | AC5, AC7, E11 to E13 | E11 left open, or E12 left closed, until the next read, or E13 opened before a read works | A departure the office has chosen for (STORY-010 AC2, AC3, AC7); a hand close (STORY-014) |
```

#### S5-23. Session 5 in the grill record

From: RUN-2026-12-22-11, findings 1, 3 and 4.

G61's row takes your answer A; the header counts 5 branches walked and none open, names rules 4 and 6 in the lens walk, and says you confirmed the floors; the third call records that you kept DEC-051 at low (0.4); Decisions reached gains D54; "Not settled here" drops G61 and lists the re-cuts the sweeps caused; Changes made gains round 2's line. The Confirmation stays not given: it is the last item, asked once round 2 is applied.

Header line (`prds/PRD-001-grill.md`):

Before:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on four of the five breaks MOD-001 raised in RUN-2026-12-22-8 (R10, R11, R12 and R14) · Answered by: Sam Rivera, in writing · Branches: 5 walked, 1 open (G61) · Gap lenses: rules 2, 3, 11 and 14 and D50 to D53 walked over two passes: the first raised G61, the second added nothing
```

After:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on four of the five breaks MOD-001 raised in RUN-2026-12-22-8 (R10, R11, R12 and R14) · Answered by: Sam Rivera, in writing · Branches: 5 walked, none open · Gap lenses: rules 2, 3, 4, 6, 11 and 14 and D50 to D53 walked over two passes: the first raised G61, the second added nothing
```

The line after the header (`prds/PRD-001-grill.md`):

Before:

```text
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-9/grill-transcript.md`. G57 to G60 were put to Sam Rivera as MOD-001's R10, R11, R12 and R14 in `factory/runs/RUN-2026-12-22-8/sam-round-1.md`, without DEC-002's lines beside them, and answered in `sam-review.md` there, part 2, with the figures and the floor of each; they are recorded here, not asked again, and the transcript shows each floor. Each change, before and after: `factory/runs/RUN-2026-12-22-9/drafts.md`.
```

After:

```text
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-9/grill-transcript.md`. G57 to G60 were put to Sam Rivera as MOD-001's R10, R11, R12 and R14 in `factory/runs/RUN-2026-12-22-8/sam-round-1.md`, without DEC-002's lines beside them, and answered in `sam-review.md` there, part 2, with the figures and the floor of each; they are recorded here, not asked again, and the transcript shows each floor. Sam Rivera has since read DEC-002's lines word for word and confirmed each with its floor shown, and answered G61, in `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2. Each change, before and after: `factory/runs/RUN-2026-12-22-9/drafts.md`.
```

Not settled here (`prds/PRD-001-grill.md`):

Before:

```text
Not settled here: MOD-001 R13, which settles with PRD-001 Q13; MOD-001's walks and term rows that still name R10, R12 and R14 as undecided, which the model station walks again; and G61, open.
```

After:

```text
Not settled here: MOD-001 R13, which settles with PRD-001 Q13; MOD-001's walks and term rows that still name R10, R12 and R14 as undecided, and a switch's close and its checkout (D53, D54), which the model station walks again in full; criteria for D54, which go to prd-to-stories with D34's; and the re-cut of STORY-003, STORY-010 and STORY-019, which this session's sweeps pushed further past the story contract (STORY-003 at 9 criteria and 448 words, STORY-010 at 475 words, STORY-019 at 9 criteria and 488 words), and of STORY-009, already past it, which G57's sweep lengthens to 433 words; each goes to prd-to-stories after Sam Rivera's yes, untrimmed.
```

Questions, G61 row (`prds/PRD-001-grill.md`):

Before:

```text
| G61 | States and timing · rules 3 and 4, D34, D53 · lens walk | When a switch to close (D53) closes a departure while a traveller is in checkout, does the checkout complete, and does its booking join D28's count? | Yes, as at an edit's close (D34): it completes, its booking is a clash under rule 4, and it joins D28's count and Q12 | awaiting Sam Rivera | open | none yet |
```

After:

```text
| G61 | States and timing · rules 3 and 4, D34, D53 · lens walk | When a switch to close (D53) closes a departure while a traveller is in checkout, does the checkout complete, and does its booking join D28's count? | Yes, as at an edit's close (D34): it completes, its booking is a clash under rule 4, and it joins D28's count and Q12 | A | taken | PRD-001 D54 |
```

Decisions reached, D54 (after D53) (`prds/PRD-001-grill.md`):

Before:

```text
- States and timing, rule 3: when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (PRD-001 D53; `decisions/DEC-051-switch-to-close-applies-at-once.md`).
```

After:

```text
- States and timing, rule 3: when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (PRD-001 D53; `decisions/DEC-051-switch-to-close-applies-at-once.md`).
- States and timing, rules 3 and 4: a checkout already started when the office's switch to close closes a departure completes, and its booking is a clash under rule 4; a switch's close joins D28's count and Q12; a seat held before it is refused as rule 4 already reads (PRD-001 D54; `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`).
```

Calls made, the third (`prds/PRD-001-grill.md`):

Before:

```text
- DEC-051 is drafted at low (0.4), not the medium (0.5) Sam Rivera gave for R14, because it rests on DEC-003 (0.4), which gives the office the choice it switches, as DEC-028, its counterpart, does. Part 2 of `factory/runs/RUN-2026-12-22-9/sam-round-1.md` asks.
```

After:

```text
- DEC-051 is drafted at low (0.4), not the medium (0.5) Sam Rivera gave for R14, because it rests on DEC-003 (0.4), which gives the office the choice it switches, as DEC-028, its counterpart, does. Sam Rivera kept it at part 2 of `factory/runs/RUN-2026-12-22-9/sam-review.md`: "Low (0.4). DEC-051 rests on DEC-003, which gives the office the choice it switches, as DEC-028 does for keep open. My MD-19 figure capped R14 at DEC-023 and missed DEC-003." [E: Sam Rivera, 2026-12-22]
```

Changes made, round 2 and the share (`prds/PRD-001-grill.md`):

Before:

```text
- The evidence share, recounted on the applied text, is 0.49: 111 cited, 103 inferred and 11 assumed.
```

After:

```text
- [x] S5-18 to S5-23 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`, round 2: G61's lines in rule 4, Dependencies, Q12, D28, D53 and D54, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- The evidence share, recounted on the text as round 2 leaves it, is 0.49: 112 cited, 105 inferred and 11 assumed.
```

Confirmation (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. Sam Rivera confirms session 5 after G61 is answered and the changes are applied, having read it top to bottom on the real file.
```

After:

```text
Not yet given. G61 is answered and carried; Sam Rivera confirms session 5 once round 2 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.
```

#### S5-24. The session 5 transcript

From: RUN-2026-12-22-11, finding 1.

G61 ends at "awaiting Sam Rivera". It takes your answer, figure and floor word for word, the outcome and the check against earlier answers; your floors answer and DEC-051's figure follow, word for word.

Opening note (`factory/runs/RUN-2026-12-22-9/grill-transcript.md`):

Before:

```text
Each turn copies the question and the recommended answer word for word from the round that put it, the options from MOD-001's row, then the floor, then Sam Rivera's answer, figures and floor word for word, then the outcome and the checks against earlier answers. One gap lens walk over the four answers follows, and raised G61, put below with a recommended answer. A second pass adds nothing. Each change is drafted in `factory/runs/RUN-2026-12-22-9/drafts.md`; nothing is applied until Sam Rivera says yes.
```

After:

```text
Each turn copies the question and the recommended answer word for word from the round that put it, the options from MOD-001's row, then the floor, then Sam Rivera's answer, figures and floor word for word, then the outcome and the checks against earlier answers. One gap lens walk over the four answers follows, and raised G61, put below with a recommended answer. A second pass adds nothing. Each change is drafted in `factory/runs/RUN-2026-12-22-9/drafts.md`; nothing is applied until Sam Rivera says yes. G61's answer came in `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2, and its changes are drafted in round 2, `factory/runs/RUN-2026-12-22-9/drafts-2.md`.
```

G61, the answer (`factory/runs/RUN-2026-12-22-9/grill-transcript.md`):

Before:

```text
Answer: awaiting Sam Rivera, in part 2 of `factory/runs/RUN-2026-12-22-9/sam-round-1.md`. Outcome: open. Once answered, its change is drafted in a later round, as it changes a PRD-001 line.
```

After:

```text
**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2:

> A. It completes, and its booking is a clash under rule 4, as D6 has it for a read and D34 for an edit. It joins D28's count and Q12. Stopping it (C) would change the payment flow, which criterion 4 and D6 and D34 keep. A held seat at a switch's close is already refused: rule 4 refuses payment for a seat held "before the close" wherever rules 2 and 3 close a departure. The round that drafts G61's lines should say so in its D-entry.

Sam Rivera's figure and floor, word for word: Low (0.4), no higher than DEC-051 (0.4), whose close it follows, or DEC-034 (0.4), whose reason it applies. Floor: criterion 4's line that "nothing changes the booking or payment flow between 18 December and 6 January", which A keeps

Outcome: taken, as recommended. Decision: PRD-001 D54, a root decision (`decisions/DEC-052-checkout-completes-at-a-switchs-close.md`): it touches DEC-002 criterion 4's payment flow line and widens D34 to a switch. Its lines are drafted in round 2 (`factory/runs/RUN-2026-12-22-9/drafts-2.md`), and D54 says the held seat at a switch's close is already refused, as Sam Rivera asked.

Checked against earlier answers: D6 (a read) and D34 (an edit) complete a checkout under way at their close for the same reason. D21 refuses a seat held before any close rules 2 and 3 make, and D53's switch is a rule 3 close, so the held seat needs no new line. DEC-030's count takes the switch, as it took an edit at G34. No other clash.

---

## Sam Rivera's other answers in part 2

Word for word from `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2.

**The floors.** Asked whether R10, R11, R12 and R14 stand with their floors shown:

> Yes, each. I read criterion 4, C1 and C8 word for word in the transcript. None of the four reads anything new or changes a booking or payment step. R14 keeps C1: the office still chooses, departure by departure, and D53 says only when a choice to close applies.

**DEC-051's figure.** Asked whether DEC-051 and R14's figure sit at low (0.4) or medium (0.5):

> Low (0.4). DEC-051 rests on DEC-003, which gives the office the choice it switches, as DEC-028 does for keep open. My MD-19 figure capped R14 at DEC-023 and missed DEC-003.

Outcome: G57 to G60 stand with DEC-002's lines shown word for word, and the third call made for Sam Rivera, DEC-051 at low (0.4), is kept.
```

Frontmatter, links (`factory/runs/RUN-2026-12-22-9/grill-transcript.md`):

Before:

```text
links: [PRD-001, PRD-001-grill, MOD-001, RISK-001, DEC-002, DEC-003, DEC-023, DEC-028, DEC-029, DEC-032, DEC-034, DEC-041]
```

After:

```text
links: [PRD-001, PRD-001-grill, MOD-001, RISK-001, DEC-002, DEC-003, DEC-023, DEC-028, DEC-029, DEC-032, DEC-034, DEC-041, DEC-051, DEC-052]
```

Frontmatter, sources (`factory/runs/RUN-2026-12-22-9/grill-transcript.md`):

Before:

```text
sources: [factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-8/sam-round-1.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, prds/RISK-001-guide-calendar-sync.md]
```

After:

```text
sources: [factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-8/sam-round-1.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-22-9/sam-review.md]
```

### Part C: R13, choice A (only on Sam Rivera's A)

#### S5-25. Amber: R13, choice A: PRD-001's lines

From: Your answer to R13 in part 2 of `sam-round-2.md`, if it is A; MOD-001 R13; RUN-2026-12-22-12. Only on A.

Only if you choose A. Rules 4 and 11 each gain one clause, after D21's, with a semicolon, so no sentence a story cites moves: a seat held before the close, still within its 48 hours when the departure opens again (rule 4) or another guide is named (rule 11), can be paid for as a new booking on an open departure. R13 reads INV-4 against both rules. Q13 stays open as D55's check; D55 records the call at low (0.4); Related names DEC-053. Shown before and after as an amend-approved-artifact.

Rules, rule 4 (whole line, after S5-18) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).
```

After:

```text
4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).
```

Rules, rule 11 (whole line) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
11. When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).
```

After:

```text
11. When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).
```

Open questions, Q13 (whole row) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
| Q13 | If a departure reopens while a hold refused at its close is still within its 48 hours, can the hold be paid? Sam Rivera leans to yes, since the traveller did nothing wrong, unless Waypoint's terms, read under Q2, end a hold when its departure closes, when the answer is no (PRD-001-grill, G42). | Rules 4 and 11 and D21, which say nothing of a reopened departure; RISK-001 R30 | Sam Rivera, once the adviser's reading of the terms is in (Q2) | 2027-02-26, before any pilot | low (0.4): it waits on the terms, which no workspace file holds |
```

After:

```text
| Q13 | If a departure reopens while a hold refused at its close is still within its 48 hours, can the hold be paid? Sam Rivera leans to yes, since the traveller did nothing wrong, unless Waypoint's terms, read under Q2, end a hold when its departure closes, when the answer is no (PRD-001-grill, G42). D55 decides yes now, at low (0.4), on that lean; this row's answer is D55's check, and a no reverses it. | D55, which a no reverses, and its lines in rules 4 and 11; RISK-001 R30 | Sam Rivera, once the adviser's reading of the terms is in (Q2) | 2027-02-26, before any pilot | low (0.4): it waits on the terms, which no workspace file holds |
```

Decisions, D55 (new, after D54) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Status: held, open: Q12. Root decision: `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`.

## Change log
```

After:

```text
Status: held, open: Q12. Root decision: `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`.

**PRD-001 D55 · A seat held before a close whose 48 hours have not run out when its departure opens again can be paid for, as a new booking on an open departure; decided now at low confidence, with Q13's answer as its check.**
Why: the traveller did nothing wrong, and a hold runs 48 hours [E: context/glossary.md]; paying for a held seat on an open departure is today's payment flow, so DEC-002 criterion 4 is kept, and it is a no, ending a hold at its close, that would change the flow. [I] Deciding now lets the model station answer MOD-001 R13 and pass, where waiting would hold prd-to-prototype and prd-to-stories until 2027-02-26; Q13 is due before any pilot, so a no reverses D55 before a traveller pays under it. [I] "My lean stays yes, since the traveller did nothing wrong." [E: Sam Rivera, 2026-12-22]
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R13, recorded in grill session 6, G62, edges, rules 4 and 11 and D21, choosing A in round 2 of RUN-2026-12-22-9, on the lean of G42 and Q13.
Turned down: keep R13 open until Q13 (the model station cannot pass, and prd-to-prototype and prd-to-stories wait until 2027-02-26); no, the hold ends at its close (turns away a traveller who did nothing wrong, and changes the payment flow before the terms say it must).
Status: held, open: Q13, its check. Root decision: `decisions/DEC-053-reopened-hold-can-be-paid.md`.

## Change log
```

Related, grill record (after S5-18) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-052 in `decisions/`, DEC-048 to DEC-052 at draft until their grade, DEC-010 superseded by DEC-014
```

After:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-053 in `decisions/`, DEC-048 to DEC-053 at draft until their grade, DEC-010 superseded by DEC-014
```

Change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rules 4 and 11, Q13, Decision D55 (new) and Related: a seat held before a close whose 48 hours have not run out when the departure opens again, or another guide is named, can be paid for, as a new booking on an open departure, decided now at low (0.4) on Sam Rivera's lean, with Q13's answer as its check (D55); Related names DEC-053; the evidence share is recounted, 114 cited, 107 inferred and 11 assumed, 0.49, as it was. Grill session 6, G62, from MOD-001 R13, round 2 of RUN-2026-12-22-9, amend-approved-artifact, on Sam Rivera's yes.

```

#### S5-26. R13, choice A: DEC-053 and the track record

From: Your answer to R13, if it is A; grill-me step 7 (root decisions). Only on A.

Only if you choose A. DEC-053 is D55's root decision, at low (0.4), no higher than Q13 or DEC-024, with Q13's answer as its check date. The track record gains its row, and R13's note says D55 settled it, the call.

New file, `decisions/DEC-053-reopened-hold-can-be-paid.md`:

```text
---
id: DEC-053
type: decision
title: A hold refused at a close can be paid if the departure reopens
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-024]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-024-held-seat-refused-at-close.md, models/MOD-001-departure-availability.md, context/glossary.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
evidence: 0.55
updated: 2026-12-22
graded: none
light: amber
---

# A hold refused at a close can be paid if the departure reopens

## Decision

A seat held before a close whose 48 hours have not run out when its departure opens again, at a read or an edit, or when the office names another guide after a leaving, can be paid for, as a new booking on an open departure. It is decided now, at low confidence, so the model station can answer MOD-001 R13; PRD-001 Q13's answer, once the adviser has read Waypoint's terms, is its check, and a no reverses it.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R13, choosing A in round 2 of RUN-2026-12-22-9, recorded in PRD-001's grill session 6, G62, edges. Carried in PRD-001 D55, rules 4 and 11 and Q13.

Status: held, open: Q13 · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-024 refuses payment for a seat held before a close while the departure is closed. [E: decisions/DEC-024-held-seat-refused-at-close.md]
- A hold "Ends after 48 hours with no reminder to anyone." [E: context/glossary.md]
- MOD-001 R13 reads INV-4 against rules 4 and 11 and D21, and gives A as "yes, as a new booking on an open departure". [E: models/MOD-001-departure-availability.md]
- The model station's done-when needs every break answered by a decision, so R13 open under Q13 keeps the model from passing until 2027-02-26. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Decide yes now, at low (0.4), with Q13's answer as its check | A rule line and a decision that a no from the terms reverses, before any pilot [I] |
| B | Keep R13 open until Q13 | The model station, and prd-to-prototype and prd-to-stories after it, until 2027-02-26 [I] |

## The choice

Option A, as recommended, on Sam Rivera's lean, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`: "My lean stays yes, since the traveller did nothing wrong." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G62, rules 4 and 11 and D21 said nothing of a departure that reopens while a refused hold still has hours to run, and Q13 asked it. [E: prds/PRD-001-guide-calendar-sync.md] |
| Trade-off | If the terms end a hold when its departure closes, the rule lines and D55 are reversed by 2027-02-26, and any criterion written for D55 changes with them. [I] |
| Confidence | Low (0.4), no higher than PRD-001 Q13 (0.4), which waits on the terms, or DEC-024 (0.4), whose refusal at the close it ends at a reopen. Q13's answer, once the adviser's reading of the terms is in, would lower it, to a reversal if the terms end a hold at its close, or raise it no higher than DEC-024 allows. [I] |
| Check date | 2027-02-26: PRD-001 Q13's answer, from the adviser's reading of Waypoint's terms (Q2), which says whether a hold ends when its departure closes. |

## Change log

- 2026-12-22: written in round 2 of RUN-2026-12-22-9 from PRD-001's grill session 6, G62, as a root decision of PRD-001 (D55), from MOD-001 R13, on Sam Rivera's yes. It says "Carried in" from the start, since it goes in only with the lines it names.
```

Track record, MOD-001 R13's note (`record/track-record.md`):

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R13 | Break: a hold refused at a close, on a departure that reopens within its 48 hours, may or may not be paid (PRD-001 Q13); recommend A, it can, unless the terms end a hold at its close | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera; settles with PRD-001 Q13 |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R13 | Break: a hold refused at a close, on a departure that reopens within its 48 hours, may or may not be paid (PRD-001 Q13); recommend A, it can, unless the terms end a hold at its close | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera; settled by PRD-001 D55 (`decisions/DEC-053-reopened-hold-can-be-paid.md`), the call, G62 in RUN-2026-12-22-9, with Q13 as its check |
```

Track record, row appended (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-052 | A checkout already started when the office's switch to close closes a departure completes, and its booking is a clash under rule 4; a switch's close joins D28's count and Q12 | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-9, round 2; PRD-001 D54, grill session 5, G61, from the gap lens walk |
```

After:

```text
| 2026-12-22 | grill-me | DEC-052 | A checkout already started when the office's switch to close closes a departure completes, and its booking is a clash under rule 4; a switch's close joins D28's count and Q12 | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-9, round 2; PRD-001 D54, grill session 5, G61, from the gap lens walk |
| 2026-12-22 | grill-me | DEC-053 | A seat held before a close whose 48 hours have not run out when its departure reopens can be paid for, as a new booking on an open departure; decided now, with Q13's answer as its check | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-9, round 2; PRD-001 D55, grill session 6, G62, from MOD-001 R13 |
```

#### S5-27. R13, choice A: RISK-001 R30

From: Your answer to R13, if it is A. Only on A.

Only if you choose A. R30 had no control and waited on Q13; it now names D55 as its control and Q13 as the check. Its ratings stay as the lenses gave them.

R30 (whole row) (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| R30 | A departure a busy time closed reopens at the next read once the time clears, as one closed by a tentative time that never firms up does by design; if it reopens within a hold's 48 hours, no rule says whether the refused hold can be paid or has ended, so the traveller refused yesterday can see the seat on sale today, and support cannot say which applies | F18; Rules 4 and 5; PRD-001 D7, D21 | Medium [I]: the pilot allows up to one closure in ten from tentative times that never firm up (Goals, the tentative row; D7), and a hold runs 48 hours [E: context/glossary.md] | Medium [I]: a promise missed, and a ticket support has no answer for | No control | One line in rule 4: a hold still within its 48 hours when its departure reopens can be paid as before; one line and a tester case; deferred in grill session 4 (GS4-9) to PRD-001 Q13, which Sam Rivera answers once the adviser's reading of the terms is in (Q2), by 2027-02-26, since terms that end a hold at its departure's close would answer it the other way | Sam Rivera | 2027-02-26 | medium (0.5), as DEC-008 (0.5) on how many tentative times firm up; the week-six count would move it |
```

After:

```text
| R30 | A departure a busy time closed reopens at the next read once the time clears, as one closed by a tentative time that never firms up does by design; if it reopens within a hold's 48 hours, no rule says whether the refused hold can be paid or has ended, so the traveller refused yesterday can see the seat on sale today, and support cannot say which applies | F18; Rules 4 and 5; PRD-001 D7, D21 | Medium [I]: the pilot allows up to one closure in ten from tentative times that never firm up (Goals, the tentative row; D7), and a hold runs 48 hours [E: context/glossary.md] | Medium [I]: a promise missed, and a ticket support has no answer for | PRD-001 rules 4 and 11 (D55; `decisions/DEC-053-reopened-hold-can-be-paid.md`): a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure | Taken in grill session 6 (G62, PRD-001 D55), decided now at low (0.4) on Sam Rivera's lean; Q13, once the adviser's reading of the terms is in (Q2), by 2027-02-26, is its check, and terms that end a hold at its departure's close reverse it | Sam Rivera | 2027-02-26 | medium (0.5), as DEC-008 (0.5) on how many tentative times firm up; the week-six count would move it |
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · RUN-2026-12-22-9, round 2, PRD-001's grill session 6, G62, on Sam Rivera's yes: R30's control is D55, decided now at low (0.4), and Q13 is its check; risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

#### S5-28. R13, choice A: stories that quote rules 4 and 11

From: Grill-me step 7 (every story quoting a changed rule re-quotes it). Only on A.

Only if you choose A. Four stories quote rule 4 whole and seven quote rule 11 whole; each takes the new clause word for word. No criterion changes: D55's criteria go to prd-to-stories.

STORY-004, Constraints, Rule 4 (after S5-21) (`stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`):

Before:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the guide's part; the office's part: STORY-016 |
```

After:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the guide's part; the office's part: STORY-016 |
```

STORY-007, Constraints, Rule 4 (after S5-21) (`stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`):

Before:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the first sentence, through the grill line (AC6, E6); Home: STORY-004 |
```

After:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the first sentence, through the grill line (AC6, E6); Home: STORY-004 |
```

STORY-015, Constraints, Rule 4 (after S5-21) (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | its second sentence's clause on paying for a seat held before the close (AC3, E5); the rest: Home: STORY-004 and STORY-016 |
```

After:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | its second sentence's clause on paying for a seat held before the close (AC3, E5); the rest: Home: STORY-004 and STORY-016 |
```

STORY-016, Constraints, Rule 4 (after S5-21) (`stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`):

Before:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the outfitter part of its second and third sentences; Home: STORY-004 |
```

After:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the outfitter part of its second and third sentences; Home: STORY-004 |
```

STORY-009, Constraints, Rule 11 (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 |
```

After:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 |
```

STORY-010, Constraints, Rule 11 (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 (AC7) |
```

After:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 (AC7) |
```

STORY-013, Constraints, Rule 11 (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | first three sentences; STORY-018 holds the fourth and fifth |
```

After:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | first three sentences; STORY-018 holds the fourth and fifth |
```

STORY-014, Constraints, Rule 11 (`stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`):

Before:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | second sentence; Home: STORY-013 |
```

After:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | second sentence; Home: STORY-013 |
```

STORY-017, Constraints, Rule 11 (`stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md`):

Before:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | its untying (E1, E5) and second sentence (AC1); Home: STORY-013 |
```

After:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | its untying (E1, E5) and second sentence (AC1); Home: STORY-013 |
```

STORY-018, Constraints, Rule 11 (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | fourth and fifth sentences; Home: STORY-013 for the first three |
```

After:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | fourth and fifth sentences; Home: STORY-013 for the first three |
```

STORY-019, Constraints, Rule 11 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 (AC4) |
```

After:

```text
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 (AC4) |
```

#### S5-29. R13, choice A: session 6 and the transcript

From: Your answer to R13, if it is A. Only on A.

Only if you choose A. Session 6 records G62 apart from session 5, as you asked that R13 get no second answer there. Session 5's "Not settled here" points to it. The transcript gains G62 with the floor word for word; the quoted answer is your words from `sam-review-2.md`, word for word: if they are more than "A", they replace the "A" shown, and nothing else changes.

Session 5, Not settled here (after S5-23) (`prds/PRD-001-grill.md`):

Before:

```text
Not settled here: MOD-001 R13, which settles with PRD-001 Q13; MOD-001's walks and term rows that still name R10, R12 and R14 as undecided, and a switch's close and its checkout (D53, D54), which the model station walks again in full; criteria for D54, which go to prd-to-stories with D34's; and the re-cut of STORY-003, STORY-010 and STORY-019, which this session's sweeps pushed further past the story contract (STORY-003 at 9 criteria and 448 words, STORY-010 at 475 words, STORY-019 at 9 criteria and 488 words), and of STORY-009, already past it, which G57's sweep lengthens to 433 words; each goes to prd-to-stories after Sam Rivera's yes, untrimmed.
```

After:

```text
Not settled here: MOD-001 R13, which session 6 decides (D55), with Q13 as its check; MOD-001's walks and term rows that still name R10, R12 and R14 as undecided, and a switch's close and its checkout (D53, D54), which the model station walks again in full; criteria for D54, which go to prd-to-stories with D34's; and the re-cut of STORY-003, STORY-010 and STORY-019, which this session's sweeps pushed further past the story contract (STORY-003 at 9 criteria and 448 words, STORY-010 at 475 words, STORY-019 at 9 criteria and 488 words), and of STORY-009, already past it, which G57's sweep lengthens to 433 words; each goes to prd-to-stories after Sam Rivera's yes, untrimmed.
```

Session 6 (new, appended) (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. G61 is answered and carried; Sam Rivera confirms session 5 once round 2 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.
```

After:

```text
Not yet given. G61 is answered and carried; Sam Rivera confirms session 5 once round 2 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.

## Session 6 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, on MOD-001 R13, the one break the model station cannot pass while it stays open · Answered by: Sam Rivera, in writing · Branches: 1 walked, none open · Gap lenses: rules 4 and 11 and D55 walked once; it raised nothing
Every turn, with the options, the floor it touches and the reasons: `factory/runs/RUN-2026-12-22-9/grill-transcript.md`, G62. It was put to Sam Rivera in round 2 of RUN-2026-12-22-9 (`factory/runs/RUN-2026-12-22-9/sam-round-2.md`), with DEC-002 criterion 4 word for word; session 5 did not ask it, as Sam Rivera wrote that R13 "should not get a second answer in session 5". Each change, before and after: `factory/runs/RUN-2026-12-22-9/drafts-2.md`.
Not settled here: PRD-001 Q13, which stays open as D55's check; MOD-001 R13 and INV-4, which the model station walks again under D55; criteria for D55, which go to prd-to-stories.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G62 | Edges · rules 4 and 11, D21, Q13 · MOD-001 R13 | Decide R13 now, yes at low (0.4) with Q13's answer as its check, so the model station can pass, or keep it open until Q13? | A: decide yes now, at low (0.4), on Sam Rivera's lean, with Q13's answer as its check | A | taken | PRD-001 D55 |

### Decisions reached
- Edges, rules 4 and 11: a seat held before a close whose 48 hours have not run out when the departure opens again, or another guide is named, can be paid for, as a new booking on an open departure; decided now at low (0.4), with Q13's answer as its check (PRD-001 D55; `decisions/DEC-053-reopened-hold-can-be-paid.md`).
- Settled from sources in the lens walk, with no question: a hold paid after a reopen is a new booking on an open departure, so it is no clash, nothing new is stored, and the office's list under rule 11 shows a held seat as a clash only while its departure is closed.

### Calls made for the owner (provisional, veto welcome)
- D55's lines join rule 4's second sentence and rule 11's held-seat clause, each after D21's, with a semicolon, so no sentence number a story cites moves.

### Deferred, each with an owner
- PRD-001 Q13 stays open as D55's check: Sam Rivera, once the adviser's reading of the terms is in (Q2), by 2027-02-26. A no reverses D55.

### Assumptions now on the record
- None new.

### Changes made to the PRD
- [x] S5-25 to S5-29 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`: rules 4 and 11, Q13, D55, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.

### Sharpest remaining risk
If Waypoint's terms end a hold when its departure closes, D55 is wrong, and the lines in rules 4 and 11 and any criterion written for it are reversed. Q13 is due 2027-02-26, before any pilot, so no traveller pays under D55 before the check. Confidence that D55 holds: low (0.4), no higher than Q13 (0.4) or DEC-024 (0.4).

### Confirmation
Not yet given. Sam Rivera confirms session 6 once round 2 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.
```

G62 (appended) (`factory/runs/RUN-2026-12-22-9/grill-transcript.md`):

Before:

```text
Outcome: G57 to G60 stand with DEC-002's lines shown word for word, and the third call made for Sam Rivera, DEC-051 at low (0.4), is kept.
```

After:

```text
Outcome: G57 to G60 stand with DEC-002's lines shown word for word, and the third call made for Sam Rivera, DEC-051 at low (0.4), is kept.

---

## G62 (grill session 6)

From MOD-001 R13, put to Sam Rivera in round 2 of RUN-2026-12-22-9 (`factory/runs/RUN-2026-12-22-9/sam-round-2.md`), not in session 5, as Sam Rivera asked. Lens: edges, rules 4 and 11, D21 and Q13.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

It touches the payment flow line: A keeps today's flow, where a held seat is paid for within its 48 hours; a no to Q13 would end a hold at its close.

**Question.** The model station's done-when needs every break answered by a decision, and R13 is open under Q13, so the model cannot pass and prd-to-prototype and prd-to-stories wait until 2027-02-26. Decide R13 now, or keep it open?

| Option | What it means |
|---|---|
| Recommended | A. Decide R13 now, yes, at low (0.4), on Sam Rivera's lean, with Q13's answer as its check date: a seat held before a close, still within its 48 hours when the departure opens again or another guide is named, can be paid for, as a new booking on an open departure. |
| B | Keep R13 open and wait for Q13, by 2027-02-26. |

Confidence in the recommendation: low (0.4), no higher than PRD-001 Q13 (0.4), which waits on the terms, or DEC-024 (0.4), whose refusal at the close it ends at a reopen.

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`:

> A

Outcome: taken, as recommended. Decision: PRD-001 D55, a root decision (`decisions/DEC-053-reopened-hold-can-be-paid.md`).

Checked against earlier answers: D21 refuses a held seat while its departure is closed, and D55 leaves that as it is; G42 deferred this branch to Q13 with the lean yes, and Q13 now checks D55. No other clash.

Gap lens walk of D55, over rules 4 and 11 and D21, D38 and D44: a hold paid after a reopen is a new booking on an open departure, so no clash shows and nothing new is stored, and the office's list under rule 11 shows the held seat as a clash only while the departure is closed. Nothing raised.
```

### Part D: the confirmations, asked last

#### S5-30. Confirm session 6

From: Grill-me step 7: the person confirms the record as it finally stands. Only on A.

Only if you chose A, and only once S5-25 to S5-29 are applied: read session 6 top to bottom on the real file. Your words go in word for word.

Session 6, Confirmation (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. Sam Rivera confirms session 6 once round 2 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 6 top to bottom on the real file, after round 2 of RUN-2026-12-22-9: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

#### S5-31. Confirm session 5

From: Grill-me step 7; RUN-2026-12-22-11, finding 1.

Last, once everything else is applied: read session 5 top to bottom on the real file. Your words go in word for word. Then session 5 goes to the grader.

Session 5, Confirmation (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. G61 is answered and carried; Sam Rivera confirms session 5 once round 2 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 5 top to bottom on the real file, after round 2 of RUN-2026-12-22-9: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

## The sweeps

### `--stale` on every decision

Run on the real files on 2026-12-22, `node scripts/check-workspace.mjs examples/waypoint --stale examples/waypoint/decisions/*.md`. It lists 18 lines, each drafted as done in S5-14:

- DEC-034 to DEC-046, 13 files, the drafting line of RUN-2026-12-21-15: "Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied." Each file's line above it already records the yes ("on Sam Rivera's yes in RUN-2026-12-21-15: the Decision says "Carried in""), so the drafted line ends at its D-entry, as RUN-2026-12-22-10 proposed for DEC-048. Each is graded pass and stays so: no claim, figure or date moves.
- DEC-048 to DEC-051, the same sentence from round 1 of this run. Each gains the newest-first line the grader wrote, and its drafted line ends at "RUN-2026-12-22-8.".
- DEC-033, line 119 of its body, a different listing ("waits on a yes"): its RUN-2026-12-21-7 line ends "Waiting for Sam Rivera's yes on the whole file." The line two above records that yes, from `sam-review-3.md`. Drafted as done, outside the 17 the task named, since `--stale` lists it.

Run again on the copy with S5-14 to S5-17 applied, `--stale` lists nothing in any decision (below).

### The STORY-009 class: a criterion lifting a close at once with no feed condition

Every criterion in `stories/` that says "at once", or where an edit opens or lifts a close, read on 2026-12-22:

| Criterion | What it says at once | In the class? |
|---|---|---|
| STORY-001 AC3, STORY-011 AC2 | a link that cannot be read is refused at once | No: no close |
| STORY-002 AC7 | an edit judges overlap again at once, and it closes | No: closes only |
| STORY-003 AC8 | lifts at once, "from a feed that can be read" (session 5) | No: has the condition; AC9 holds the broken feed |
| STORY-005 AC3 | a failed read shows at once | No: no close |
| STORY-009 AC5 | an undecided departure closes, after an edit at once | No: closes only |
| STORY-009 AC7 | "opens again", "after an edit at once" | **Yes**: no feed condition. S5-22 |
| STORY-010 AC2 | a departure chosen to close closes, after an edit at once | No: closes only |
| STORY-010 AC3 | a departure marked keep open stays open after an edit | No: no lift |
| STORY-010 AC7 | opens after an edit "at once" while its feed can be read (session 5) | No: has the condition |
| STORY-010 AC8 | a switch to close closes at once | No: closes only |
| STORY-019 AC1 | counts a closure "however many busy times close it at once" | No: a count |
| STORY-019 AC4 | does not count a closure an edit lifts | No: a count, and D50 only lets fewer closures end on an edit |

The examples beside STORY-003 AC8 (E11, E12) and STORY-010 AC7 (E22) open at once under a criterion that already says the feed can be read, so they hold. STORY-009 E12 now says so too, and E13 is the broken feed's case.


## Checks on the copies

Both copies hold the real workspace of 2026-12-22 with this round applied in order: `copy-noA` with S5-14 to S5-24, `copy-A` with S5-14 to S5-29. S5-30 and S5-31 are not applied: they wait for Sam Rivera's words. `councils/` sits beside each copy, as beside the real workspace.

**Workspace check.** It raises only grade gates, each of which clears when that decision's own grade passes:

- PRD-001 is approved and cites DEC-048, DEC-049, DEC-050 and DEC-051, not graded pass. The real tree raises these four today.
- PRD-001 cites DEC-052 (S5-18), and on A DEC-053 (S5-25), each new and graded none.
- PRD-001 cites DEC-030, which S5-19 sends back to graded none, and DEC-030 itself is flagged because PRD-001 builds on it.

That is 7 problems without A and 8 with it, against 4 on the real tree. No other gate: every quote, source, link, title and evidence share holds.

**Listings, on every file the round touches (37) and this file.**

- `--hedges`: none, on the real files or either copy.
- `--movers`: none. DEC-049, DEC-052 and DEC-053 each name every cap and a mover that raises no higher than it allows.
- `--stale`: 19 lines on the real files; 1 on each copy. The one left is session 2's header in the grill record, "PRD-001 at approved, updated 2026-12-21", a dated line about that session, as it stands on the real tree; this round does not touch it.
- `--unlabelled`: the lines it lists are the kinds it lists on the real files, to be read: each Decision, Decided by and Status line, the D-entry headings, Turned down and Status lines, transcript turns, record bullets, track record rows and example rows. Each new claim line in DEC-052, DEC-053, D54 and D55 ends in a label.

**`check-set.mjs`** on `stories/`: the same 11 lines on the real files and on both copies (STORY-003's "The office's words" and "Overlap edges", STORY-006 and STORY-014), none new.

**Story length** (`count-words.mjs`, on copy-A): STORY-003 448 words and 9 criteria, STORY-009 433 words (420 before), STORY-010 475 words, STORY-019 488 words and 9 criteria. Session 5's "Not settled here" lists all four for a prd-to-stories re-cut (S5-23). STORY-004, STORY-007, STORY-015 and STORY-016 change only in quotes, which are not counted.

**Confidence pairs checked** (step 8): DEC-049 at 0.4 against DEC-017 and DEC-005 (0.4), with DEC-029 and DEC-032 (0.5) above; DEC-052 at 0.4 against DEC-051, DEC-034, DEC-030 and Q12 (each 0.4); DEC-030 at 0.4, which DEC-052 names as a cap at the same figure, as DEC-034 does; DEC-053 at 0.4 against Q13 and DEC-024 (0.4); session 6's sharpest risk at 0.4, the same; DEC-048 stays 0.5, against DEC-023 (0.5). The track record rows for DEC-049, DEC-052 and DEC-053 read low (0.4).

**Check dates** (step 8): DEC-048's reads Q3 for how soon the guide is told, then feed status by guide, which shows how long a feed stayed unreadable; DEC-052's reads booking records for checkouts completed after a switch's close, if Q12 says they keep it [A]; DEC-053's reads Q13's answer, which says whether the terms end a hold at its close.

**For domain-model, not drafted here** (grill-me step 7: a rule change goes back for a full walk of the model): rule 4's switch close and its checkout (D54) as a new break or row, R15 in RUN-2026-12-22-12's terms, capped at DEC-051 and DEC-034 (0.4); R11's figure, low (0.4) with DEC-049; on A, R13 settled by D55, and INV-4 and its identity walked under rules 4 and 11 as D55 reads them; R10's mover turned round, as Sam Rivera agreed; and RUN-2026-12-22-12's six findings, the links to DEC-048 to DEC-053 once each passes among them. The track record's R13 row reads medium (0.5) where MOD-001's row reads 0.4 for the recommendation: the station should make them agree.


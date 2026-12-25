---
id: RUN-2026-12-22-9-drafts-4
type: run
title: PRD-001 grill sessions 5 and 6, round 4 drafts, S5-39 to S5-46
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-14-grade, RUN-2026-12-22-9-drafts-3, PRD-001, RISK-001, DEC-030, DEC-033, DEC-045, DEC-048, DEC-051, DEC-053, DEC-054, STORY-015]
sources: [factory/runs/RUN-2026-12-22-14/grader.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md, factory/runs/RUN-2026-12-22-9/sam-review-3.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, prds/PRD-001-guide-calendar-sync.md, prds/RISK-001-guide-calendar-sync.md, record/track-record.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill sessions 5 and 6, round 4 drafts, S5-39 to S5-46

The grade of sessions 5 and 6, RUN-2026-12-22-14, failed red on two majors: DEC-030 had no track record row for G61's widening, and RISK-001's subject and baseline still named sessions 2 to 5 and D18 to D53. It found eight minors in DEC-030, DEC-033, DEC-048, DEC-051, DEC-053, DEC-054 and STORY-015. This round drafts a fix for each, and for each line the class sweeps found. MOD-001 is not touched: domain-model is walking it.

Each before was matched once in its real file on 2026-12-22, after the confirmations, or, where an edit follows another in the same file, once in the text the earlier edit leaves. The whole set was applied in order to a copy; the checks below name every gate it raises. Nothing is applied to the real files.

- **S5-39 and S5-40, the two majors.** DEC-030's row of 2026-12-22, with its trade-off and check date (finding 3); RISK-001 to sessions 2 to 6 and D18 to D56.
- **S5-41 to S5-43, the answers quoted.** DEC-053 and DEC-054 quote Sam Rivera's written answers; S5-43 is Amber, PRD-001 D56's who-and-when line, and PRD-001 stays approved only on Sam Rivera's yes to it.
- **S5-44 to S5-46, the frontmatter and DEC-033.** `sources`, `updated` and DEC-033's two change log lines.

When applied: each changed file's `updated` reads 2026-12-22; if the apply falls later, `updated` and the change log lines take that date. Then the regrade of the decisions and rows changed, as RUN-2026-12-22-14's trade-off says.

| File | Items (S5-) | Edits |
|---|---|---|
| `decisions/DEC-030-count-every-late-checkout.md` | 39 | 4 |
| `record/track-record.md` | 39 | 1 |
| `prds/RISK-001-guide-calendar-sync.md` | 40 | 4 |
| `decisions/DEC-053-reopened-hold-can-be-paid.md` | 41 | 5 |
| `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md` | 42 | 5 |
| `prds/PRD-001-guide-calendar-sync.md` | 43 | 2 |
| `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` | 44 | 2 |
| `decisions/DEC-051-switch-to-close-applies-at-once.md` | 44 | 3 |
| `decisions/DEC-045-full-refund-before-a-guide-is-named.md` | 44 | 2 |
| `decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md` | 45 | 5 |
| `stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md` | 46 | 1 |

## The items

### Part A: the two majors

#### S5-39. DEC-030: its 2026-12-22 row, its trade-off and check date

From: RUN-2026-12-22-14, findings 1 and 3; the sources sweep.

G61 widened DEC-030 on 2026-12-22, so it gets a row of that date, appended at the end; the row of 2026-12-21 stays as it was called. Its trade-off and check date named only a read's close, though its Decision and PRD-001 Q12 name three. Its Decision cites four decisions by path that `sources` did not list.

Trade-off (`decisions/DEC-030-count-every-late-checkout.md`):

Before:

```text
| Trade-off | It assumes booking records keep when a read closed each departure, which PRD-001 Q12 asks. [A] |
```

After:

```text
| Trade-off | It assumes booking records keep when a read, an edit or the office's switch to close closed each departure, which PRD-001 Q12 asks. [A] |
```

Check date (`decisions/DEC-030-count-every-late-checkout.md`):

Before:

```text
| Check date | 2027-06-30: the pilot's count of checkouts completed after a read closed their departure, read against support's count of mid-checkout double-bookings. |
```

After:

```text
| Check date | 2027-06-30: the pilot's count of checkouts completed after a read, an edit or the office's switch to close closed their departure, read against support's count of mid-checkout double-bookings. |
```

Frontmatter, `sources` (`decisions/DEC-030-count-every-late-checkout.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, context/glossary.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, context/glossary.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-034-checkout-completes-at-an-edits-close.md, decisions/DEC-035-late-booking-shown-on-the-office-list.md, decisions/DEC-052-checkout-completes-at-a-switchs-close.md]
```

Change log, new top line (`decisions/DEC-030-count-every-late-checkout.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Trade-off and Check date name a read's, an edit's or the office's switch's close, as the Decision and PRD-001 Q12 do (finding 3); `sources` lists the four decisions the Decision cites; the track record gains a row of this date for the call G61 widened (finding 1); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.

```

Track record, row appended (`record/track-record.md`):

Before:

```text
| 2026-12-22 | verify-before-send | DEC-030, DEC-033 to DEC-046, DEC-048 to DEC-054, PRD-001, PRD-001-grill, RISK-001, the track record and STORY-001, 002, 003, 004, 006, 007, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018 and 019 | Fail at grill (sessions 5 and 6): two majors (no 2026-12-22 track record row for DEC-030, amended at G61; RISK-001's header and baseline still read "after grill sessions 2 to 5 (PRD-001 D18 to D53)" though PRD-001 holds D54 to D56) and eight minors (DEC-030's trade-off and check date name a read's close only; DEC-033's change log points to the wrong line and still waits on a given yes; DEC-048 and DEC-051 miss a cited file in sources; DEC-053 and DEC-054 quote Sam Rivera's lean, not the answer; STORY-015 and DEC-033 `updated` not moved); done-when met for both sessions, every quote word for word, 24 evidence shares confirmed, all eight RUN-2026-12-22-10 and -11 findings fixed | high | 2026-12-23 | open | RUN-2026-12-22-14 |
```

After:

```text
| 2026-12-22 | verify-before-send | DEC-030, DEC-033 to DEC-046, DEC-048 to DEC-054, PRD-001, PRD-001-grill, RISK-001, the track record and STORY-001, 002, 003, 004, 006, 007, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018 and 019 | Fail at grill (sessions 5 and 6): two majors (no 2026-12-22 track record row for DEC-030, amended at G61; RISK-001's header and baseline still read "after grill sessions 2 to 5 (PRD-001 D18 to D53)" though PRD-001 holds D54 to D56) and eight minors (DEC-030's trade-off and check date name a read's close only; DEC-033's change log points to the wrong line and still waits on a given yes; DEC-048 and DEC-051 miss a cited file in sources; DEC-053 and DEC-054 quote Sam Rivera's lean, not the answer; STORY-015 and DEC-033 `updated` not moved); done-when met for both sessions, every quote word for word, 24 evidence shares confirmed, all eight RUN-2026-12-22-10 and -11 findings fixed | high | 2026-12-23 | open | RUN-2026-12-22-14 |
| 2026-12-22 | grill-me | DEC-030 | Booking records count every checkout completed after a read, an edit or the office's switch to close closed its departure; a clash is rule 4's meaning, a held seat after a leaving and a booking completed after a leaving's close included | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-9, round 2; PRD-001 D54, grill session 5, G61; the call widened from the row of 2026-12-21, which stays as it was called |
```

#### S5-40. RISK-001: the subject and baseline name sessions 2 to 6

From: RUN-2026-12-22-14, finding 2; `--stale`.

The header and the baseline still named sessions 2 to 5 and D18 to D53, though sessions 5 and 6 added D54 to D56 and this register's own round 2 and round 3 lines put them in its controls. `--stale` also lists the register's Confidence cell for "D43 to D45": that range names the controls session 4 chose for R38 to R40, and is true, but the cell leaves out that session 6 widened R39's and R40's (D56), so a clause is added; the range stays, and the line stays on `--stale`'s list, held.

Header, Subject (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 5 (PRD-001 D18 to D53). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

After:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 6 (PRD-001 D18 to D56). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

Output contract, Baseline (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 5, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 6, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

Output contract, Confidence (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| Confidence | Per risk, in its row. For the register: low (0.3), no higher than R20 and R24, the high-impact ratings with the least behind them. Five high-impact rows rest on assumptions (R1's, R20's and R24's impact; R8's, R9's and R24's likelihood), the first lenses ran in sequence in one context, there is no vertical starter, and no workspace file holds Waypoint's terms; the F7 returns added three high-impact rows, R38 to R40, each rated by judgement at 0.4 to 0.6, and Sam Rivera chose a control for each in grill session 4 (PRD-001 D43 to D45, D47 and D49): R38's waits in part on the finance lead's word on where the balance sits (Q15), and R39's on the adviser's reading of a leaving against consumer law (Q2, D47). The adviser's answer (Q2), the engineering estimate (Q3), the pilot outfitters' answers (Q10), the engineering lead's word on outfitter payouts and on what the payout run reads, finance's word on where the balance sits, and support's refund guidance, all due by 2027-03-05, would raise it, and Q13's answer on a reopened hold would lower it, or raise it no higher than R20 and R24 allow; grill session 4 has answered what it was asked. [I] |
```

After:

```text
| Confidence | Per risk, in its row. For the register: low (0.3), no higher than R20 and R24, the high-impact ratings with the least behind them. Five high-impact rows rest on assumptions (R1's, R20's and R24's impact; R8's, R9's and R24's likelihood), the first lenses ran in sequence in one context, there is no vertical starter, and no workspace file holds Waypoint's terms; the F7 returns added three high-impact rows, R38 to R40, each rated by judgement at 0.4 to 0.6, and Sam Rivera chose a control for each in grill session 4 (PRD-001 D43 to D45, D47 and D49), and widened R39's and R40's in grill session 6 to a traveller who pays for a held seat after a naming (D56): R38's waits in part on the finance lead's word on where the balance sits (Q15), and R39's on the adviser's reading of a leaving against consumer law (Q2, D47). The adviser's answer (Q2), the engineering estimate (Q3), the pilot outfitters' answers (Q10), the engineering lead's word on outfitter payouts and on what the payout run reads, finance's word on where the balance sits, and support's refund guidance, all due by 2027-03-05, would raise it, and Q13's answer on a reopened hold would lower it, or raise it no higher than R20 and R24 allow; grill session 4 has answered what it was asked. [I] |
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, finding 2, on Sam Rivera's yes: the header and the baseline name PRD-001 at approved after grill sessions 2 to 6 (D18 to D56); the Confidence cell says session 6 widened R39's and R40's controls (D56); risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

### Part B: the answers quoted

#### S5-41. DEC-053: The choice quotes the written answer

From: RUN-2026-12-22-14, finding 7; the lean sweep.

The choice quoted the lean of RUN-2026-12-22-8, given before the question was put. It now quotes the answer, part 2 of `sam-review-2.md`, and keeps the lean after it as the reason the answer names. The who-decided line names the file, and `sources` lists it.

Decision, who decided (`decisions/DEC-053-reopened-hold-can-be-paid.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R13, choosing A in round 2 of RUN-2026-12-22-9, recorded in PRD-001's grill session 6, G62, edges. Carried in PRD-001 D55, rules 4 and 11 and Q13.
```

After:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R13, choosing A in round 2 of RUN-2026-12-22-9 (`factory/runs/RUN-2026-12-22-9/sam-review-2.md`, part 2), recorded in PRD-001's grill session 6, G62, edges. Carried in PRD-001 D55, rules 4 and 11 and Q13.
```

The choice (`decisions/DEC-053-reopened-hold-can-be-paid.md`):

Before:

```text
Option A, as recommended, on Sam Rivera's lean, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`: "My lean stays yes, since the traveller did nothing wrong." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, part 2: "My answer: **A.** Decide R13 now, yes, at low (0.4), on my lean, with Q13's answer as its check." [E: Sam Rivera, 2026-12-22] The lean it names, given before the question was put, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`: "My lean stays yes, since the traveller did nothing wrong." [E: Sam Rivera, 2026-12-22]
```

Frontmatter, `sources` (`decisions/DEC-053-reopened-hold-can-be-paid.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-024-held-seat-refused-at-close.md, models/MOD-001-departure-availability.md, context/glossary.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-024-held-seat-refused-at-close.md, models/MOD-001-departure-availability.md, context/glossary.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md]
```

Change log, new top line (`decisions/DEC-053-reopened-hold-can-be-paid.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: The choice quotes Sam Rivera's answer from `sam-review-2.md`, part 2, with the lean after it; the who-decided line names that file, and `sources` lists it; the evidence share is recounted, 7 cited, 5 inferred and 0 assumed, 0.58 (finding 7); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.

```

Frontmatter, evidence (`decisions/DEC-053-reopened-hold-can-be-paid.md`):

Before:

```text
evidence: 0.55
```

After:

```text
evidence: 0.58
```

#### S5-42. DEC-054: The choice quotes the written answer

From: RUN-2026-12-22-14, finding 8; the lean sweep.

The choice quoted the lean Sam Rivera gave with the question. It now quotes the answer, "A to both", from `sam-review-3.md`, as the transcript carries it, and keeps the lean after it. The who-decided line names the file, and `sources` lists it.

Decision, who decided (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-22, in writing, recorded in PRD-001's grill session 6, G63, edges, a question Sam Rivera raised on reading session 6. Carried in PRD-001 D56, rule 17 and Dependencies.
```

After:

```text
Decided by Sam Rivera, 2026-12-22, in writing (`factory/runs/RUN-2026-12-22-9/sam-review-3.md`), recorded in PRD-001's grill session 6, G63, edges, a question Sam Rivera raised on reading session 6. Carried in PRD-001 D56, rule 17 and Dependencies.
```

The choice (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
A to both parts, as recommended, on Sam Rivera's lean, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: "My lean is yes to both." [E: Sam Rivera, 2026-12-22]
```

After:

```text
A to both parts, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-3.md`, as the transcript has it: "A to both" [E: Sam Rivera, 2026-12-22] The lean Sam Rivera gave with the question, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: "My lean is yes to both." [E: Sam Rivera, 2026-12-22]
```

Frontmatter, `sources` (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md, decisions/DEC-053-reopened-hold-can-be-paid.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md, decisions/DEC-053-reopened-hold-can-be-paid.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/sam-review-3.md]
```

Change log, new top line (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: The choice quotes Sam Rivera's answer, "A to both", from `sam-review-3.md`, with the lean after it; the who-decided line names that file, and `sources` lists it; the evidence share is recounted, 8 cited, 6 inferred and 0 assumed, 0.57 (finding 8); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.

```

Frontmatter, evidence (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
evidence: 0.54
```

After:

```text
evidence: 0.57
```

#### S5-43. Amber: PRD-001 D56's who and when quotes the written answer

From: The lean sweep of RUN-2026-12-22-14, findings 7 and 8.

D56's who-and-when line quoted the lean as the answer, the class findings 7 and 8 name. It now quotes "A to both". The count of labels does not change, so the share stays. D55 is not changed: its who-and-when quotes no lean, and its Why quotes the lean as a reason, which it is. PRD-001 stays approved only on your yes to these exact lines.

Amber, decisions, D56, who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-22, in writing, grill session 6, G63, edges, rules 11 and 17, D44, D49 and D55, a question Sam Rivera raised on reading session 6, answered A to both parts, on the lean Sam Rivera gave with it: "My lean is yes to both." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Who and when: Sam Rivera, 2026-12-22, in writing, grill session 6, G63, edges, rules 11 and 17, D44, D49 and D55, a question Sam Rivera raised on reading session 6, answered in round 3 of RUN-2026-12-22-9: "A to both" [E: Sam Rivera, 2026-12-22]
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Decision D56, who and when: it quotes Sam Rivera's answer, "A to both", in place of the lean given with the question; the evidence share is unchanged, 116 cited, 109 inferred and 11 assumed, 0.49, as it was. RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, the sweep of findings 7 and 8, amend-approved-artifact, on Sam Rivera's yes.

```

### Part C: the frontmatter and DEC-033

#### S5-44. Cited files added to `sources`

From: RUN-2026-12-22-14, findings 5 and 6; the sources sweep.

Each root decision lists in `sources` every file it cites. DEC-048 cites DEC-011 for what it reads; DEC-051 cites DEC-052 by path, and `links` gains it too; DEC-045 cites DEC-047 by path. DEC-030's four are in S5-39, DEC-033's three in S5-45.

Frontmatter, `sources` (`decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts.md, decisions/DEC-023-overlap-judged-again-on-edit.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-011-broken-company-feed-notice.md]
```

Change log, new top line (`decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: `sources` lists DEC-011, which the Check date cites (finding 5); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.

```

Frontmatter, `sources` (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, decisions/DEC-052-checkout-completes-at-a-switchs-close.md]
```

Frontmatter, `links` (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
links: [PRD-001, DEC-002, DEC-003, DEC-023, DEC-028]
```

After:

```text
links: [PRD-001, DEC-002, DEC-003, DEC-023, DEC-028, DEC-052]
```

Change log, new top line (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: `sources` and `links` list DEC-052, which the Decision cites (finding 6); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.

```

Frontmatter, `sources` (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, context/glossary.md, signals/2026-11-24-support-thread-export.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, context/glossary.md, signals/2026-11-24-support-thread-export.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md]
```

Change log, new top line (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: `sources` lists DEC-047, which the Decision cites by path (the sweep of findings 5 and 6); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.

```

#### S5-45. DEC-033: two change log lines, `updated` and `sources`

From: RUN-2026-12-22-14, findings 4 and 10; the sources sweep.

Sam Rivera's yes on the whole file is in the line directly above the RUN-2026-12-21-7 rework line, not two above. The oldest line still waited on a yes and two answers given since, so it ends at its run, as S5-14 did for DEC-034 to DEC-046. The file changed today, so `updated` moves. Its Decision cites `pending-changes.md` and its change log two RUN-2026-12-21-10 files by path, which `sources` did not list.

Change log, the RUN-2026-12-21-7 rework line (`decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`):

Before:

```text
- 2026-12-21: reworked in RUN-2026-12-21-7 on Sam Rivera's Change in `factory/runs/RUN-2026-12-21-7/sam-review.md`. The Confidence cell is now Sam Rivera's words: it names DEC-001 and DEC-002 and gives movers the tagging can read. Sam Rivera's answers to the two open questions are recorded under The research slot and after the clash rulings, so the Open questions section is gone and the status line no longer reads open. DEC-001's signing, applied the same day on Sam Rivera's yes, now shows in the Decision, the context line on DEC-001's sign-off and the log reading. `sam-review.md` added to `sources`. Evidence share recounted: 38 of 57, 0.67. Not graded. Sam Rivera's yes on the whole file followed, in the line two above.
```

After:

```text
- 2026-12-21: reworked in RUN-2026-12-21-7 on Sam Rivera's Change in `factory/runs/RUN-2026-12-21-7/sam-review.md`. The Confidence cell is now Sam Rivera's words: it names DEC-001 and DEC-002 and gives movers the tagging can read. Sam Rivera's answers to the two open questions are recorded under The research slot and after the clash rulings, so the Open questions section is gone and the status line no longer reads open. DEC-001's signing, applied the same day on Sam Rivera's yes, now shows in the Decision, the context line on DEC-001's sign-off and the log reading. `sam-review.md` added to `sources`. Evidence share recounted: 38 of 57, 0.67. Not graded. Sam Rivera's yes on the whole file followed, in the line above.
```

Change log, the oldest line (`decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`):

Before:

```text
- 2026-12-21: written in RUN-2026-12-21-7 from Sam Rivera's answers to REV-002. Not graded. Waiting for Sam Rivera to read this draft and say yes, and for the two open questions.
```

After:

```text
- 2026-12-21: written in RUN-2026-12-21-7 from Sam Rivera's answers to REV-002.
```

Change log, new top line (`decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: the RUN-2026-12-21-7 rework line points to the line above, which holds Sam Rivera's yes, and the oldest line ends at its run (finding 4); `updated` moves to this date (finding 10); `sources` lists the three run files the record cites; RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes. No claim or label changed.

```

Frontmatter, `updated` (`decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`):

Before:

```text
updated: 2026-12-21

```

After:

```text
updated: 2026-12-22

```

Frontmatter, `sources` (`decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`):

Before:

```text
sources: [factory/runs/RUN-2026-12-21-7/sam-answers.md, ideas/REV-002-leadership-review-of-the-support-test.md, ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-group-requests.csv, context/strategy.md, context/personas/README.md, factory/runs/RUN-2026-12-21-7/sam-review.md, factory/runs/RUN-2026-12-21-7/sam-review-3.md, decisions/DEC-020-prd-001-story-rulings.md]
```

After:

```text
sources: [factory/runs/RUN-2026-12-21-7/sam-answers.md, ideas/REV-002-leadership-review-of-the-support-test.md, ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-group-requests.csv, context/strategy.md, context/personas/README.md, factory/runs/RUN-2026-12-21-7/sam-review.md, factory/runs/RUN-2026-12-21-7/sam-review-3.md, decisions/DEC-020-prd-001-story-rulings.md, factory/runs/RUN-2026-12-21-7/pending-changes.md, factory/runs/RUN-2026-12-21-10/grader.md, factory/runs/RUN-2026-12-21-10/sam-review.md]
```

#### S5-46. STORY-015: `updated`

From: RUN-2026-12-22-14, finding 9; the updated sweep.

Its rule 4 quote changed on 2026-12-22, with D54 and D55. The story shape has no change log, so only the date moves.

Frontmatter, `updated` (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
updated: 2026-12-21

```

After:

```text
updated: 2026-12-22

```

## The sweeps

Each class the grade names, swept across every file the run changed: the 43 outputs RUN-2026-12-22-14 graded, and the transcript. MOD-001 is left out: domain-model is walking it.

- **A root decision amended on a later day with no new row.** Each decision's body, above its change log, was compared with the last commit. Only DEC-030 changed a call made on an earlier day (S5-39). DEC-048 to DEC-054 are new, each with a row of 2026-12-22. DEC-033 to DEC-046 changed only change log lines. [I]
- **A register naming an older reach of the PRD.** `--stale`, with its new range check, lists two lines in RISK-001. The Subject is fixed in S5-40, and so is the Baseline, which names no range. The Confidence cell's "D43 to D45" names the controls session 4 chose, which is true, so it stays; S5-40 adds that session 6 widened R39's and R40's (D56). The line stays on `--stale`'s list, held. The header's "(PRD-001 D34 to D49)" names the controls session 4 chose, in a sentence about that read, and the round 2 and round 3 change log lines name the later ones. PRD-001's Related line and the record's session headers name the right ranges. [I]
- **A change log line untrue to its file, or still waiting on a yes given since.** DEC-033 (S5-45). `--stale` lists no other in the files the run changed. [I]
- **A quote of a lean where a written answer exists.** DEC-053 and DEC-054 (S5-41, S5-42), and PRD-001 D56's who-and-when line (S5-43, Amber). D55's Why quotes the lean as a reason, which it is, and its who-and-when quotes no lean, so it stays. G62's recommended cell in the record names the lean the option rests on, and is not changed: the record is confirmed. [I]
- **A cited file missing from `sources`.** In root decisions, every file cited by path or for what it reads: DEC-048 (DEC-011) and DEC-051 (DEC-052) as the grade found, and DEC-030 (four decisions), DEC-045 (DEC-047) and DEC-033 (three run files) from the sweep (S5-39, S5-44, S5-45). In every other file the run changed, each path an `[E]` label cites is in `sources`, as the frontmatter standard asks; PRD-001 names `factory/runs/RUN-2026-12-22-8/sam-review.md` by path with no `[E]` label, so it stays. [I]
- **`updated` behind a change.** STORY-015 and DEC-033 (S5-45, S5-46). The other 41 files and the transcript read 2026-12-22. [I]
- **Held, not changed.** DEC-030's who-decided line still names only session 2, G28, as the grade notes under its assumptions; its change log and the new row name G61. The grill record is not changed, since both sessions are confirmed; this round touches no line those sessions record except D56's, whose answer the record already quotes as "A to both". [I]


## Checks on the copies

The whole round, S5-39 to S5-46, was applied in order to a copy of the real tree as it stands after the confirmations. Every before matched once; no edit had an after equal to its before.

- **Workspace check:** 9 problems on the copy, the same 9 as the real tree: PRD-001 cites DEC-030 and DEC-048 to DEC-054, none graded pass, and builds on DEC-030. They clear when the regrade passes those decisions.
- **`--hedges` and `--movers`** on the 11 files the round touches: none on the real tree, none on the copy.
- **`--stale`:** two lines on the real tree, both in RISK-001; one on the copy, the Confidence cell's "D43 to D45", held as the sweeps say.
- **`--unlabelled`:** 3 new lines on the copy, each a read line kind (a check date cell, a who-decided line and a track record row).
- **`check-set.mjs`:** the same 11 lines on the real tree and the copy.
- **Evidence shares:** DEC-053 goes from 0.55 to 0.58 (7 cited, 5 inferred); DEC-054 from 0.54 to 0.57 (8 cited, 6 inferred); PRD-001 stays 0.49 (116, 109, 11); the others carry no label change.


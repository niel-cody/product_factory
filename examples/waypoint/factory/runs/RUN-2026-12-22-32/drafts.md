---
id: RUN-2026-12-22-32-drafts
type: run
title: PRD-001 grill session 11 drafts, S11-1 to S11-14
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-32-round-1, RUN-2026-12-22-32-transcript, PRD-001, PRD-001-grill, RISK-001, DEC-002, DEC-045, DEC-050]
sources: [factory/runs/RUN-2026-12-22-32/sam-round-1.md, factory/runs/RUN-2026-12-22-32/grill-transcript.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-045-full-refund-before-a-guide-is-named.md, decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md, context/glossary.md, factory/runs/RUN-2026-12-22-22/source-check/third/STORY-024.md, factory/runs/RUN-2026-12-22-22/source-check/third/STORY-025.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 11 drafts, S11-1 to S11-14

Grill session 11 takes the two places the third source check in RUN-2026-12-22-22 found where PRD-001's own lines give opposite results, as G78 and G79 in `sam-round-1.md`. Every answer's lines are drafted here: an item marked "Only if you answer" applies on that answer alone, and the rest apply on any answer. The grill record's session 11 (S11-8) is drafted on A to both, and each other answer's item changes the record lines it touches.

| Answer | Items |
|---|---|
| Any | S11-1, S11-8, S11-13, then S11-14 last |
| A to G78 | S11-2, S11-3, S11-4 |
| B to G78 | S11-9, S11-10, S11-11 |
| A to G79 | S11-5, S11-6, S11-7 |
| B to G79 | S11-12 |

Edits, counted with `grep -c '^Before:$'` on this file: 65, in 6 files, no new file, across every answer; one set of answers applies at most 40. Each before was matched once in its real file on 2026-12-22, or in the file as the items before it leave it. Two sets were applied in order to copies of the real tree, S11-14 left out: A to both, and B to both. Nothing is applied to the real files, and no workspace file is changed while the grade of sessions 8 to 10 runs.

The amend-or-supersede rule (grill-me step 7): A or B to G78 widens DEC-050 to rule 17's steps and reverses nothing, so the file is amended in place, with G78's options as rows of their own and a change log line, goes back to graded none, and gets a new track-record row, as DEC-055's amended call did on the same day. A to G79 narrows DEC-045, amended the same way, with a new row, as it was decided on an earlier day; B keeps D45 as decided, so DEC-045 does not change.

| File | Items | Edits |
|---|---|---|
| `prds/RISK-001-guide-calendar-sync.md` | S11-1 | 3 |
| `prds/PRD-001-guide-calendar-sync.md` | S11-2, S11-5, S11-9, S11-12, S11-13 | 21 |
| `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md` | S11-3, S11-10 | 18 |
| `record/track-record.md` | S11-4, S11-7, S11-11 | 3 |
| `decisions/DEC-045-full-refund-before-a-guide-is-named.md` | S11-6 | 9 |
| `prds/PRD-001-grill.md` | S11-8, S11-9, S11-12, S11-14 | 11 |

## The items

#### S11-1. RISK-001: session 11 in the header and baseline

On any answer. Session 11 changes PRD-001, so the header and baseline name sessions 2 to 11. No risk row changes: R28's control, a group set for two guides not sold to one, stands on either answer to G78.

Header, Subject (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 10 (PRD-001 D18 to D61). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

After:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 11 (PRD-001 D18 to D61). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

Output contract, Baseline (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 10, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 11, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Grill session 11 (RUN-2026-12-22-32), G78 and G79, on Sam Rivera's yes: the header and the baseline name PRD-001 at approved after grill sessions 2 to 11. Risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

#### S11-2. Amber: PRD-001 on A to G78: rule 17's steps run while the close holds

Only if you answer A to G78. Rule 17 gains one sentence that reads every "guide is named" in it as a guide named in the leaver's place; D52 says so, with G78 in its Who and when and Turned down. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 17, a sentence before the last (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).
```

After:

```text
In this rule, a guide is named only when the office names another guide in the leaver's place, as rule 11 lifts its close; naming a guide already on the departure is not, so each step above runs on until the close lifts (PRD-001 D52). During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).
```

Amber, decisions, D52 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D52 · Naming a guide already on a departure in a leaver's place does not lift rule 11's close; the office names another guide, or cancels.**
```

After:

```text
**PRD-001 D52 · Naming a guide already on a departure in a leaver's place does not lift rule 11's close, so rule 17's steps run on as if no guide were named; the office names another guide, or cancels.**
```

Amber, decisions, D52 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R12, recorded in grill session 5, G59, safety, rule 11 and D41. No rule line changes: rule 11 lifts the close only when the office names another guide in the leaver's place, and a guide already named is not another.
```

After:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R12, recorded in grill session 5, G59, safety, rule 11 and D41. No rule line changes: rule 11 lifts the close only when the office names another guide in the leaver's place, and a guide already named is not another. Widened in grill session 11, G78, money and states, rules 11 and 17, D43, D46 and D59, from the third source check of STORY-024 in RUN-2026-12-22-22: rule 17 reads a guide named in the leaver's place, so its steps run while the close holds, and rule 17 says so.
```

Amber, decisions, D52 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Turned down: any naming lifts it (a group set for two guides sells to one); it lifts once the office also lowers the maximum group size (a new step and words on a screen).
```

After:

```text
Turned down: any naming lifts it (a group set for two guides sells to one); it lifts once the office also lowers the maximum group size (a new step and words on a screen); for G78, naming any guide ends rule 17's steps though the close stands (a balance and no seven-day alert on a departure nobody new leads).
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 17 and Decision D52: in rule 17, a guide is named only when the office names another guide in the leaver's place, so naming a guide already on the departure leaves each step running until rule 11's close lifts. Grill session 11, G78, from the third source check of STORY-024 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-32, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S11-3. DEC-050 amended on A to G78

Only if you answer A to G78. A widens DEC-050 to rule 17's steps and reverses nothing, so the file is amended, with G78's options as rows of their own, and goes back to graded none. Its confidence stays low (0.4).

Decision (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
Only a guide not already named on the departure lifts it. The office names another guide, or cancels.
```

After:

```text
Only a guide not already named on the departure lifts it. The office names another guide, or cancels. Rule 17's steps run on while the close holds: in rule 17, a guide is named only when the office names another guide in the leaver's place.
```

Decided by (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R12 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G59, safety. Carried in PRD-001 D52. No rule line changes: rule 11 already lifts the close only when the office names another guide in the leaver's place, and this reads "another" as a guide not already named on it.
```

After:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R12 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G59, safety. Carried in PRD-001 D52. No rule line changes: rule 11 already lifts the close only when the office names another guide in the leaver's place, and this reads "another" as a guide not already named on it. Widened by Sam Rivera, 2026-12-22, in grill session 11, G78, from the third source check of STORY-024 in RUN-2026-12-22-22.
```

Options, two new rows after C (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
| C | Yes, once the office also lowers the maximum group size to what one guide may lead | A new step and words on a screen [I] |
```

After:

```text
| C | Yes, once the office also lowers the maximum group size to what one guide may lead | A new step and words on a screen [I] |
| G78 A | For G78, yes: in rule 17, a guide is named only when the office names another guide in the leaver's place, as rule 11 lifts its close. Naming a guide already on the departure is not, so every step runs on until the close lifts. | Support gets alerts, and travellers keep the full refund, on a departure that still has a guide named on it. [I] |
| G78 B | For G78, no: naming any guide ends rule 17's steps, as its words read, though rule 11's close stands. | A traveller pays a balance, and support gets no seven-day alert, for a departure that stays closed because no one new leads it in the leaver's place. [I] |
```

The choice (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: no, only a guide not already named lifts it". And, for grill session 5: "Naming a guide already on the departure in the leaver's place does not lift the close. A group set for two guides must not sell to one (RISK-001 R28). The office names another guide, or cancels." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: no, only a guide not already named lifts it". And, for grill session 5: "Naming a guide already on the departure in the leaver's place does not lift the close. A group set for two guides must not sell to one (RISK-001 R28). The office names another guide, or cancels." [E: Sam Rivera, 2026-12-22]

At G78, option G78 A in the table above, rule 17's steps run on while the close holds. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-32/sam-review-1.md`: "<Sam Rivera's answer to G78, word for word>" [E: Sam Rivera, 2026-12-22]
```

Output contract, Trade-off (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
| Trade-off | An office whose departure needs one guide only must name another guide or cancel; it cannot reopen with the guide left. [I] |
```

After:

```text
| Trade-off | An office whose departure needs one guide only must name another guide or cancel; it cannot reopen with the guide left. [I] Since G78, support's alerts, the balance hold and the full refund run on such a departure until another guide is named in the leaver's place. [I] |
```

Frontmatter, `sources` (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-32/grill-transcript.md, factory/runs/RUN-2026-12-22-32/sam-review-1.md]
```

Frontmatter, `graded` (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Frontmatter, `evidence` (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
evidence: 0.45
```

After:

```text
evidence: 0.40
```

Change log, new top line (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision, Decided by, Options, The choice and Trade-off: rule 17's steps run on while the close holds, as a guide is named in rule 17 only when another guide is named in the leaver's place, from PRD-001's grill session 11, G78, drafted in RUN-2026-12-22-32, on Sam Rivera's yes; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.

```

#### S11-4. The track record on A to G78: DEC-050's widened call

Only if you answer A to G78. DEC-050's widened call gets a new row after the last, as DEC-055's amended call did on the same day; the earlier row stays as it was called.

A new last row, DEC-050 (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-040 | Q11 asks each award's scope and expiry; if the records hold expiry, an award that expires before the departure ends is refused at the naming, and an edit of the departure's date, start time or length that would carry it past that expiry is refused | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-30; PRD-001 D40 as widened, grill session 10, G76; replaces the DEC-040 row of 2026-12-21 |
```

After:

```text
| 2026-12-22 | grill-me | DEC-040 | Q11 asks each award's scope and expiry; if the records hold expiry, an award that expires before the departure ends is refused at the naming, and an edit of the departure's date, start time or length that would carry it past that expiry is refused | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-30; PRD-001 D40 as widened, grill session 10, G76; replaces the DEC-040 row of 2026-12-21 |
| 2026-12-22 | grill-me | DEC-050 | Naming a guide already on a departure in a leaver's place does not lift rule 11's close, and rule 17's steps run on until another guide is named in the leaver's place | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-32; PRD-001 D52 as widened, grill session 11, G78; follows the DEC-050 row of RUN-2026-12-22-9 |
```

#### S11-5. Amber: PRD-001 on A to G79: the full refund ends at the start

Only if you answer A to G79. Rule 17's third sentence and D45 bound the full refund at the departure's start, as a weather cancellation's is, with G79 in D45's Who and when and Turned down. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 17, third sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
A traveller who cancels a booking on such a departure before a guide is named gets a full refund
```

After:

```text
A traveller who cancels a booking on such a departure before a guide is named, and before the departure starts, gets a full refund
```

Amber, decisions, D45 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
who cancels a booking on a departure closed under rule 11 before a guide is named gets a full refund
```

After:

```text
who cancels a booking on a departure closed under rule 11 before a guide is named, and before the departure starts, gets a full refund
```

Amber, decisions, D45 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G46, money, rule 11 and the glossary's Cancellation policy row. A full refund within seven days of being told of a new guide is decided at G56, in D49.
```

After:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G46, money, rule 11 and the glossary's Cancellation policy row. A full refund within seven days of being told of a new guide is decided at G56, in D49. Narrowed in grill session 11, G79, money, rule 17, D46 and the glossary's Weather cancellation row, from the third source check of STORY-025 in RUN-2026-12-22-22: the refund ends at the departure's start, as a weather cancellation's does; after it, the trip's cancellation policy sets the refund, and a trip nobody leads is covered by the office's cancel with a full refund (D46).
```

Amber, decisions, D45 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Turned down: support's guidance only, with no rule (refunds stay case by case); the trip's cancellation policy, as today.
```

After:

```text
Turned down: support's guidance only, with no rule (refunds stay case by case); the trip's cancellation policy, as today; for G79, no bound at the start (a traveller can take part in a trip led by a guide the office never named, then cancel for a full refund).
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 17 and Decision D45: a traveller who cancels on a departure closed under rule 11 before a guide is named gets the full refund only before the departure starts, as for a weather cancellation. Grill session 11, G79, from the third source check of STORY-025 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-32, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S11-6. DEC-045 amended on A to G79

Only if you answer A to G79. A narrows DEC-045 and reverses nothing, so the file is amended, with G79's options as rows of their own, and goes back to graded none. Its confidence stays low (0.4).

Decision (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation.
```

After:

```text
gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation, and, as for one, only before the departure starts; after it, the trip's cancellation policy sets the refund.
```

Decided by (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-21, in grill session 4, G46, money. Carried in PRD-001 D45, rule 17 and Risks (Money).
```

After:

```text
Decided by Sam Rivera, 2026-12-21, in grill session 4, G46, money. Carried in PRD-001 D45, rule 17 and Risks (Money). Narrowed by Sam Rivera, 2026-12-22, in grill session 11, G79, from the third source check of STORY-025 in RUN-2026-12-22-22.
```

Options, two new rows after C (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
| C | The trip's cancellation policy, as today | A traveller loses money because the outfitter lost its guide [I] |
```

After:

```text
| C | The trip's cancellation policy, as today | A traveller loses money because the outfitter lost its guide [I] |
| G79 A | For G79, yes: the full refund runs before a guide is named and before the departure starts, as a weather cancellation's does. After the start, the trip's cancellation policy sets it. If nobody leads the trip, the office's cancel with a full refund still covers it (D46). | A traveller who cancels after a start with no guide named gets the policy's refund, not a full one, unless the office cancels. [I] |
| G79 B | For G79, no: the full refund runs before a guide is named, even after the departure starts, as rule 17 and D45 read now. | A traveller can take part in a trip led by a guide the office never named in Waypoint, then cancel and get a full refund. [I] |
```

The choice (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "A. A full refund on request, whoever cancels, as a weather cancellation is. For the pilot that is one line in support's guidance; later, it is a rule in the refund logic. A traveller should not lose money because the outfitter lost its guide." [E: Sam Rivera, 2026-12-21]
```

After:

```text
Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "A. A full refund on request, whoever cancels, as a weather cancellation is. For the pilot that is one line in support's guidance; later, it is a rule in the refund logic. A traveller should not lose money because the outfitter lost its guide." [E: Sam Rivera, 2026-12-21]

At G79, option G79 A in the table above, the full refund ends at the departure's start. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-32/sam-review-1.md`: "<Sam Rivera's answer to G79, word for word>" [E: Sam Rivera, 2026-12-22]
```

Output contract, Trade-off (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
| Trade-off | Waypoint refunds in full where the policy refunds in part, and support applies the line by hand in the pilot. [I] |
```

After:

```text
| Trade-off | Waypoint refunds in full where the policy refunds in part, and support applies the line by hand in the pilot. [I] Since G79, a traveller who cancels after the start gets the trip's policy refund, unless the office cancels. [I] |
```

Frontmatter, `sources` (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, context/glossary.md, signals/2026-11-24-support-thread-export.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, context/glossary.md, signals/2026-11-24-support-thread-export.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md, factory/runs/RUN-2026-12-22-32/grill-transcript.md, factory/runs/RUN-2026-12-22-32/sam-review-1.md]
```

Frontmatter, `graded` (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Frontmatter, `evidence` (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
evidence: 0.45
```

After:

```text
evidence: 0.40
```

Change log, new top line (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision, Decided by, Options, The choice and Trade-off: the full refund ends at the departure's start, as a weather cancellation's does, from PRD-001's grill session 11, G79, drafted in RUN-2026-12-22-32, on Sam Rivera's yes; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.

```

#### S11-7. The track record on A to G79: DEC-045's narrowed call

Only if you answer A to G79. DEC-045 was decided on 2026-12-21, so its narrowed call gets a new row of this date after the last row; the earlier row stays as it was called.

A new last row, DEC-045 (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-050 | Naming a guide already on a departure in a leaver's place does not lift rule 11's close, and rule 17's steps run on until another guide is named in the leaver's place | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-32; PRD-001 D52 as widened, grill session 11, G78; follows the DEC-050 row of RUN-2026-12-22-9 |
```

After:

```text
| 2026-12-22 | grill-me | DEC-050 | Naming a guide already on a departure in a leaver's place does not lift rule 11's close, and rule 17's steps run on until another guide is named in the leaver's place | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-32; PRD-001 D52 as widened, grill session 11, G78; follows the DEC-050 row of RUN-2026-12-22-9 |
| 2026-12-22 | grill-me | DEC-045 | A traveller who cancels before a guide is named, and before the departure starts, gets a full refund on request, as for weather | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-32; PRD-001 D45 as narrowed, grill session 11, G79; replaces the DEC-045 row of 2026-12-21 |
```

#### S11-8. Session 11 in the grill record

On any answer. Session 11 goes after session 10's last line, drafted on A to both questions. On another answer, that answer's item below changes the lines it touches.

Session 11, appended after the last line (`prds/PRD-001-grill.md`):

Before:

```text
Sam Rivera, 2026-12-22, having read session 10 top to bottom on the real file: "I've read session 10 as it now stands, both rounds included. G76 is recorded with my answer, A with one change, so the check reads the award of a named guide who has not left the account, and G77 with my answer, A. Rule 15, D40 and R27's control carry G76 in the words I said yes to, with the tester line for a departure rule 11 closed, and rule 17 and D56 carry G77. DEC-040 holds G76's options and my adapted answer as its own row, at graded none until its re-grade, and its new track-record row stands beside the old one. The transcript's lens line now says what rule 11 and D12 say. Q11, MOD-001's walk and the story lines stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Sam Rivera, 2026-12-22, having read session 10 top to bottom on the real file: "I've read session 10 as it now stands, both rounds included. G76 is recorded with my answer, A with one change, so the check reads the award of a named guide who has not left the account, and G77 with my answer, A. Rule 15, D40 and R27's control carry G76 in the words I said yes to, with the tester line for a departure rule 11 closed, and rule 17 and D56 carry G77. DEC-040 holds G76's options and my adapted answer as its own row, at graded none until its re-grade, and its new track-record row stands beside the old one. The transcript's lens line now says what rule 11 and D12 say. Q11, MOD-001's walk and the story lines stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 11 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the two places the third source check in RUN-2026-12-22-22 found where PRD-001's own lines give opposite results · Answered by: Sam Rivera, in writing · Branches: 2 walked, 2 asked, none open · Gap lenses: rules 11 and 17, D43, D45, D46, D49, D52, D59, Q14 and the glossary's Weather cancellation row walked over two passes: the first settled the cases listed under Decisions reached from sources, the second added nothing
Every turn, with each conflict word for word, each question's options, the floors it touches word for word and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-32/grill-transcript.md`. The conflicts are quoted from the third source checks of STORY-024 and STORY-025 in `factory/runs/RUN-2026-12-22-22/source-check/third/`. G78 and G79 were put to Sam Rivera in `factory/runs/RUN-2026-12-22-32/sam-round-1.md` and answered in `factory/runs/RUN-2026-12-22-32/sam-review-1.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-32/drafts.md`.
Not settled here: Q14, whether the payout run skips a departure still closed under rule 11 at its start; the re-grade of any decision file this session amends; MOD-001's walk of rule 17 as session 11 leaves it, which the model station walks; and the story lines that quote the changed lines, which go to prd-to-stories (STORY-024 AC1, AC4, AC5 and E6; STORY-025 AC1 and AC5). Session 8's settled line, "rule 17's steps run only while no guide is named", stays as session 8 recorded it; this session reads it.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G78 | Money and states · rules 11 and 17, D43, D46, D52, D59 · STORY-024 | A departure names guides A and C, and A leaves. The office names C, already on it, in A's place. D52 keeps the departure closed, as no one new stands in the leaver's place. Rule 17's steps run "if no guide is named", so read literally they stop: no balance alert, no seven-day alert, and the full refund ends. Do rule 17's steps run on while rule 11's close holds? | Yes: rule 17 reads a guide named in the leaver's place, so its steps run on while rule 11's close holds | A | taken | PRD-001 D52 (DEC-050 amended) |
| G79 | Money · rule 17, D45, D46, D49, the glossary · STORY-025 | A departure is still closed under rule 11 with no guide named when it starts. A traveller cancels after the start. Rule 17's third sentence gives a full refund "before a guide is named", with no bound at the start, "as for a weather cancellation". The glossary's weather cancellation runs "up to the start time", and session 4 bounds D49's week at the start for that reason. Does the full refund end at the departure's start? | Yes: the full refund ends at the start, as a weather cancellation's does; after it, the trip's policy | A | taken | PRD-001 D45 (DEC-045 amended) |

### Decisions reached
- Money and states, rule 17: a guide is named in rule 17 only when the office names another guide in the leaver's place, so naming a guide already on the departure leaves each step running until rule 11's close lifts (G78, PRD-001 D52; `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`, amended).
- Money, rule 17: the full refund before a guide is named ends at the departure's start, as a weather cancellation's does; after it, the trip's cancellation policy sets the refund (G79, PRD-001 D45; `decisions/DEC-045-full-refund-before-a-guide-is-named.md`, amended).
- Settled from sources in the lens walk, with no question: a departure where the office names another guide, not already on it, lifts its close and ends rule 17's steps, as rule 11 reads; the telling at a naming (rule 17, first sentence) is not asked here, as it follows the naming whichever way G78 goes; the D49 week starts only when a new guide is named, as rule 17's fourth sentence reads "a new guide"; a trip nobody leads at its start is cancelled by the office with a full refund when support asks (D46), and whether the payout run skips it stays with Q14.

### Calls made for the owner (provisional, veto welcome)
- G78's sentence in rule 17 is drafted words, for Sam Rivera to keep or change; G78 widens D52, a root decision, so DEC-050 is amended and gets a new track-record row.
- G79 narrows D45, a root decision, so DEC-045 is amended and gets a new track-record row.

### Deferred, each with an owner
- Carried without a question: PRD-001 Q1, Q2, Q3 and Q6 to Q16, each with its owner and date.

### Assumptions now on the record
- None new.

### Changes made to the PRD
- [x] G78: S11-2 of `factory/runs/RUN-2026-12-22-32/drafts.md`: rule 17, D52 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-32/sam-review-1.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] G79: S11-5 of `factory/runs/RUN-2026-12-22-32/drafts.md`: rule 17, D45 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-32/sam-review-1.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S11-13 of `factory/runs/RUN-2026-12-22-32/drafts.md`: the evidence share and its change log line, on Sam Rivera's yes.

### Sharpest remaining risk
Whether the payout run pays out on a departure still closed under rule 11 at its start is open (Q14), so a trip nobody leads can still be paid out before support's step reaches it. Confidence that rule 17 holds as session 11 leaves it: low (0.4), no higher than DEC-045, DEC-046 or DEC-050 (0.4); Q14's answer by 2027-02-26 would lower it, or raise it no higher than those allow.

### Confirmation
Not yet given. Sam Rivera confirms session 11 after G78 and G79 are answered and the changes are applied, having read it top to bottom on the real file.
```

Frontmatter, `sources` (`prds/PRD-001-grill.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md, factory/runs/RUN-2026-12-22-30/sam-review-2.md, factory/runs/RUN-2026-12-22-30/sam-review-3.md, factory/runs/RUN-2026-12-22-30/sam-review-4.md, factory/runs/RUN-2026-12-22-30/sam-review-5.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md, factory/runs/RUN-2026-12-22-30/sam-review-2.md, factory/runs/RUN-2026-12-22-30/sam-review-3.md, factory/runs/RUN-2026-12-22-30/sam-review-4.md, factory/runs/RUN-2026-12-22-30/sam-review-5.md, factory/runs/RUN-2026-12-22-32/grill-transcript.md, factory/runs/RUN-2026-12-22-32/sam-review-1.md]
```

#### S11-9. Amber: PRD-001 on B to G78: naming any guide ends rule 17's steps

Only if you answer B to G78, in place of S11-2. Rule 17 says naming a guide already on the departure ends its steps though the close stands; D52 and the grill record follow. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 17, a sentence before the last (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).
```

After:

```text
Naming a guide already on the departure in the leaver's place counts as naming a guide in this rule, so each step above ends then, though rule 11's close stands (PRD-001 D52). During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).
```

Amber, decisions, D52 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D52 · Naming a guide already on a departure in a leaver's place does not lift rule 11's close; the office names another guide, or cancels.**
```

After:

```text
**PRD-001 D52 · Naming a guide already on a departure in a leaver's place does not lift rule 11's close, though it ends rule 17's steps; the office names another guide, or cancels.**
```

Amber, decisions, D52 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R12, recorded in grill session 5, G59, safety, rule 11 and D41. No rule line changes: rule 11 lifts the close only when the office names another guide in the leaver's place, and a guide already named is not another.
```

After:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R12, recorded in grill session 5, G59, safety, rule 11 and D41. No rule line changes: rule 11 lifts the close only when the office names another guide in the leaver's place, and a guide already named is not another. Widened in grill session 11, G78, money and states, rules 11 and 17, D43, D46 and D59, from the third source check of STORY-024 in RUN-2026-12-22-22: naming a guide already on the departure ends rule 17's steps, though the close stands, and rule 17 says so.
```

Amber, decisions, D52 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Turned down: any naming lifts it (a group set for two guides sells to one); it lifts once the office also lowers the maximum group size (a new step and words on a screen).
```

After:

```text
Turned down: any naming lifts it (a group set for two guides sells to one); it lifts once the office also lowers the maximum group size (a new step and words on a screen); for G78, rule 17's steps running on while the close holds, the recommended answer (alerts, a held balance and a full refund on a departure with a guide named).
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 17 and Decision D52: naming a guide already on the departure in the leaver's place ends rule 17's steps, though rule 11's close stands. Grill session 11, G78, from the third source check of STORY-024 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-32, as an amend-approved-artifact, on Sam Rivera's yes.

```

Grill record, session 11, G78 row (`prds/PRD-001-grill.md`):

Before:

```text
| G78 | Money and states · rules 11 and 17, D43, D46, D52, D59 · STORY-024 | A departure names guides A and C, and A leaves. The office names C, already on it, in A's place. D52 keeps the departure closed, as no one new stands in the leaver's place. Rule 17's steps run "if no guide is named", so read literally they stop: no balance alert, no seven-day alert, and the full refund ends. Do rule 17's steps run on while rule 11's close holds? | Yes: rule 17 reads a guide named in the leaver's place, so its steps run on while rule 11's close holds | A | taken | PRD-001 D52 (DEC-050 amended) |
```

After:

```text
| G78 | Money and states · rules 11 and 17, D43, D46, D52, D59 · STORY-024 | A departure names guides A and C, and A leaves. The office names C, already on it, in A's place. D52 keeps the departure closed, as no one new stands in the leaver's place. Rule 17's steps run "if no guide is named", so read literally they stop: no balance alert, no seven-day alert, and the full refund ends. Do rule 17's steps run on while rule 11's close holds? | Yes: rule 17 reads a guide named in the leaver's place, so its steps run on while rule 11's close holds | B | overruled | PRD-001 D52 (DEC-050 amended) |
```

Grill record, session 11, Decisions reached, G78 (`prds/PRD-001-grill.md`):

Before:

```text
- Money and states, rule 17: a guide is named in rule 17 only when the office names another guide in the leaver's place, so naming a guide already on the departure leaves each step running until rule 11's close lifts (G78, PRD-001 D52; `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`, amended).
```

After:

```text
- Money and states, rule 17: naming any guide, one already on the departure included, ends rule 17's steps, though rule 11's close stands (G78, PRD-001 D52; `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`, amended).
```

Grill record, session 11, Calls made, G78 (`prds/PRD-001-grill.md`):

Before:

```text
- G78's sentence in rule 17 is drafted words, for Sam Rivera to keep or change; G78 widens D52, a root decision, so DEC-050 is amended and gets a new track-record row.
```

After:

```text
- G78's sentence in rule 17 is drafted words, for Sam Rivera to keep or change; G78 widens D52 to rule 17's steps, so DEC-050 is amended and gets a new track-record row.
```

Grill record, session 11, Changes made, G78 (`prds/PRD-001-grill.md`):

Before:

```text
- [x] G78: S11-2 of `factory/runs/RUN-2026-12-22-32/drafts.md`: rule 17, D52 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-32/sam-review-1.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] G78: S11-9 of `factory/runs/RUN-2026-12-22-32/drafts.md`: rule 17, D52 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-32/sam-review-1.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

#### S11-10. DEC-050 amended on B to G78

Only if you answer B to G78, in place of S11-3. B widens DEC-050 to rule 17's steps, so the file is amended, with G78's options as rows of their own, and goes back to graded none. Its confidence stays low (0.4).

Decision (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
Only a guide not already named on the departure lifts it. The office names another guide, or cancels.
```

After:

```text
Only a guide not already named on the departure lifts it. The office names another guide, or cancels. Naming a guide already on the departure ends rule 17's steps, though the close stands.
```

Decided by (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R12 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G59, safety. Carried in PRD-001 D52. No rule line changes: rule 11 already lifts the close only when the office names another guide in the leaver's place, and this reads "another" as a guide not already named on it.
```

After:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R12 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G59, safety. Carried in PRD-001 D52. No rule line changes: rule 11 already lifts the close only when the office names another guide in the leaver's place, and this reads "another" as a guide not already named on it. Widened by Sam Rivera, 2026-12-22, in grill session 11, G78, from the third source check of STORY-024 in RUN-2026-12-22-22.
```

Options, two new rows after C (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
| C | Yes, once the office also lowers the maximum group size to what one guide may lead | A new step and words on a screen [I] |
```

After:

```text
| C | Yes, once the office also lowers the maximum group size to what one guide may lead | A new step and words on a screen [I] |
| G78 A | For G78, yes: in rule 17, a guide is named only when the office names another guide in the leaver's place, as rule 11 lifts its close. Naming a guide already on the departure is not, so every step runs on until the close lifts. | Support gets alerts, and travellers keep the full refund, on a departure that still has a guide named on it. [I] |
| G78 B | For G78, no: naming any guide ends rule 17's steps, as its words read, though rule 11's close stands. | A traveller pays a balance, and support gets no seven-day alert, for a departure that stays closed because no one new leads it in the leaver's place. [I] |
```

The choice (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: no, only a guide not already named lifts it". And, for grill session 5: "Naming a guide already on the departure in the leaver's place does not lift the close. A group set for two guides must not sell to one (RISK-001 R28). The office names another guide, or cancels." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: no, only a guide not already named lifts it". And, for grill session 5: "Naming a guide already on the departure in the leaver's place does not lift the close. A group set for two guides must not sell to one (RISK-001 R28). The office names another guide, or cancels." [E: Sam Rivera, 2026-12-22]

At G78, option G78 B in the table above, naming a guide already on the departure ends rule 17's steps. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-32/sam-review-1.md`: "<Sam Rivera's answer to G78, word for word>" [E: Sam Rivera, 2026-12-22]
```

Output contract, Trade-off (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
| Trade-off | An office whose departure needs one guide only must name another guide or cancel; it cannot reopen with the guide left. [I] |
```

After:

```text
| Trade-off | An office whose departure needs one guide only must name another guide or cancel; it cannot reopen with the guide left. [I] Since G78, such a departure stays closed with none of rule 17's alerts, balance hold or full refund. [I] |
```

Frontmatter, `sources` (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-32/grill-transcript.md, factory/runs/RUN-2026-12-22-32/sam-review-1.md]
```

Frontmatter, `graded` (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Frontmatter, `evidence` (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
evidence: 0.45
```

After:

```text
evidence: 0.40
```

Change log, new top line (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision, Decided by, Options, The choice and Trade-off: naming a guide already on the departure ends rule 17's steps, though the close stands, from PRD-001's grill session 11, G78, drafted in RUN-2026-12-22-32, on Sam Rivera's yes; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.

```

#### S11-11. The track record on B to G78: DEC-050's widened call

Only if you answer B to G78, in place of S11-4.

A new last row, DEC-050 (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-040 | Q11 asks each award's scope and expiry; if the records hold expiry, an award that expires before the departure ends is refused at the naming, and an edit of the departure's date, start time or length that would carry it past that expiry is refused | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-30; PRD-001 D40 as widened, grill session 10, G76; replaces the DEC-040 row of 2026-12-21 |
```

After:

```text
| 2026-12-22 | grill-me | DEC-040 | Q11 asks each award's scope and expiry; if the records hold expiry, an award that expires before the departure ends is refused at the naming, and an edit of the departure's date, start time or length that would carry it past that expiry is refused | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-30; PRD-001 D40 as widened, grill session 10, G76; replaces the DEC-040 row of 2026-12-21 |
| 2026-12-22 | grill-me | DEC-050 | Naming a guide already on a departure in a leaver's place does not lift rule 11's close, and it ends rule 17's steps | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-32; PRD-001 D52 as widened, grill session 11, G78; follows the DEC-050 row of RUN-2026-12-22-9 |
```

#### S11-12. Amber: PRD-001 on B to G79: the full refund runs past the start

Only if you answer B to G79, in place of S11-5 to S11-7. Rule 17's third sentence and D45 say the full refund runs even after the departure starts; D45's Who and when and Turned down and the grill record follow. DEC-045 does not change, as B keeps it as decided. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 17, third sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
A traveller who cancels a booking on such a departure before a guide is named gets a full refund
```

After:

```text
A traveller who cancels a booking on such a departure before a guide is named, even after the departure starts, gets a full refund
```

Amber, decisions, D45 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
who cancels a booking on a departure closed under rule 11 before a guide is named gets a full refund
```

After:

```text
who cancels a booking on a departure closed under rule 11 before a guide is named, even after the departure starts, gets a full refund
```

Amber, decisions, D45 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G46, money, rule 11 and the glossary's Cancellation policy row. A full refund within seven days of being told of a new guide is decided at G56, in D49.
```

After:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G46, money, rule 11 and the glossary's Cancellation policy row. A full refund within seven days of being told of a new guide is decided at G56, in D49. In grill session 11, G79, money, rule 17, D46 and the glossary's Weather cancellation row, from the third source check of STORY-025 in RUN-2026-12-22-22: the refund has no bound at the departure's start.
```

Amber, decisions, D45 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Turned down: support's guidance only, with no rule (refunds stay case by case); the trip's cancellation policy, as today.
```

After:

```text
Turned down: support's guidance only, with no rule (refunds stay case by case); the trip's cancellation policy, as today; for G79, the refund ending at the start, as a weather cancellation's does, the recommended answer (a traveller who cancels after a start with no guide named gets the policy's refund unless the office cancels).
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 17 and Decision D45: the full refund before a guide is named runs even after the departure starts. Grill session 11, G79, from the third source check of STORY-025 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-32, as an amend-approved-artifact, on Sam Rivera's yes.

```

Grill record, session 11, G79 row (`prds/PRD-001-grill.md`):

Before:

```text
| G79 | Money · rule 17, D45, D46, D49, the glossary · STORY-025 | A departure is still closed under rule 11 with no guide named when it starts. A traveller cancels after the start. Rule 17's third sentence gives a full refund "before a guide is named", with no bound at the start, "as for a weather cancellation". The glossary's weather cancellation runs "up to the start time", and session 4 bounds D49's week at the start for that reason. Does the full refund end at the departure's start? | Yes: the full refund ends at the start, as a weather cancellation's does; after it, the trip's policy | A | taken | PRD-001 D45 (DEC-045 amended) |
```

After:

```text
| G79 | Money · rule 17, D45, D46, D49, the glossary · STORY-025 | A departure is still closed under rule 11 with no guide named when it starts. A traveller cancels after the start. Rule 17's third sentence gives a full refund "before a guide is named", with no bound at the start, "as for a weather cancellation". The glossary's weather cancellation runs "up to the start time", and session 4 bounds D49's week at the start for that reason. Does the full refund end at the departure's start? | Yes: the full refund ends at the start, as a weather cancellation's does; after it, the trip's policy | B | overruled | PRD-001 D45 |
```

Grill record, session 11, Decisions reached, G79 (`prds/PRD-001-grill.md`):

Before:

```text
- Money, rule 17: the full refund before a guide is named ends at the departure's start, as a weather cancellation's does; after it, the trip's cancellation policy sets the refund (G79, PRD-001 D45; `decisions/DEC-045-full-refund-before-a-guide-is-named.md`, amended).
```

After:

```text
- Money, rule 17: the full refund before a guide is named runs even after the departure starts, as rule 17 and D45 read (G79, PRD-001 D45).
```

Grill record, session 11, Calls made, G79 (`prds/PRD-001-grill.md`):

Before:

```text
- G79 narrows D45, a root decision, so DEC-045 is amended and gets a new track-record row.
```

After:

```text
- G79 keeps D45 as decided, so DEC-045 does not change; rule 17 and D45 say there is no bound, in drafted words.
```

Grill record, session 11, Changes made, G79 (`prds/PRD-001-grill.md`):

Before:

```text
- [x] G79: S11-5 of `factory/runs/RUN-2026-12-22-32/drafts.md`: rule 17, D45 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-32/sam-review-1.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] G79: S11-12 of `factory/runs/RUN-2026-12-22-32/drafts.md`: rule 17, D45 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-32/sam-review-1.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

#### S11-13. Amber: PRD-001: the evidence share

On any answer. The evidence share is recounted once, after every PRD edit of this session; the figure shown is the count on A to both, and it is recounted on the answers given. PRD-001 stays approved with exactly these lines if you say yes.

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · The evidence share is recounted after grill session 11's edits: 125 cited, 116 inferred and 11 assumed, 0.50, as it was. Drafted in RUN-2026-12-22-32, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S11-14. Session 11's confirmation

After every other item is applied, Sam Rivera reads session 11 top to bottom on the real file and confirms it in Sam Rivera's own words.

Session 11, Confirmation (after the apply) (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. Sam Rivera confirms session 11 after G78 and G79 are answered and the changes are applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 11 top to bottom on the real file: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

## Not drafted here

- MOD-001's walk of rule 17 goes to the domain-model station, which owns the file.
- The story lines that quote the changed lines go to prd-to-stories: STORY-024 AC1, AC4, AC5 and E6, and STORY-025 AC1 and AC5, as the source checks tag them.
- Session 8's settled line, "rule 17's steps run only while no guide is named", is session 8's record and stays; session 11 reads it.

## Checks on the copy

Run on 2026-12-22 on copies of the real tree, each with S11-14 left out and stand-ins for Sam Rivera's answers: A to both questions, B to both, and A to G78 with B to G79. Between them they apply every item. [I]

- `node scripts/check-workspace.mjs`: the real tree has 10 problems, the grade gates of DEC-006, DEC-028, DEC-040, DEC-055 and DEC-057, each seen from both ends. A to both adds 4, and B to both or A with B adds 2: each is the same grade gate, seen from both ends, for each decision file the answers amend (DEC-050 on either answer to G78, DEC-045 on A to G79), which clears at its re-grade. Nothing else names a file this session writes or changes. [I]
- `--hedges`, `--movers` and `--stale` on the ten changed or new files, on the first two copies: nothing. [I]
- PRD-001's evidence share stays 0.50 (125 cited, 116 inferred, 11 assumed) on each copy, so its frontmatter line does not change and S11-13 has only its change log line. An amended DEC-050 falls from 0.45 to 0.40, and an amended DEC-045 from 0.45 to 0.40, as their new option rows are labelled inferred. [I]
- `node skills/prd-to-stories/scripts/check-set.mjs` on the stories: the same result on the copy as on the real tree; this session changes no story. [I]


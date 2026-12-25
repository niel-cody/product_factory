---
id: RUN-2026-12-22-30-drafts
type: run
title: PRD-001 grill session 10 drafts, S10-1 to S10-15
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-30-round-1, RUN-2026-12-22-30-transcript, PRD-001, PRD-001-grill, RISK-001, DEC-002, DEC-040, DEC-041, DEC-054]
sources: [factory/runs/RUN-2026-12-22-30/sam-round-1.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-040-award-scope-and-expiry.md, factory/runs/RUN-2026-12-22-22/source-check/second/STORY-022.md, factory/runs/RUN-2026-12-22-22/source-check/second/STORY-023.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 10 drafts, S10-1 to S10-15

Grill session 10 takes the two places the second source check in RUN-2026-12-22-22 found where PRD-001's own lines give opposite results, as G76 and G77 in `sam-round-1.md`. Every answer's lines are drafted here: an item marked "Only if you answer" applies on that answer alone, and the rest apply on any answer. The grill record's session 10 (S10-6) is drafted on A to both, and each other answer's item changes the record lines it touches. The story pointers in DEC-051, DEC-055 and DEC-056 are not asked here: they wait for the stories.

| Answer | Items |
|---|---|
| Any | S10-1, S10-6, S10-14, then S10-15 last |
| A to G76 | S10-2, S10-3, S10-4 |
| B to G76 | S10-7, S10-8, S10-9 |
| C to G76 | S10-10 |
| A to G77 | S10-5 |
| B to G77 | S10-11, S10-12, S10-13 |

Edits, counted with `grep -c '^Before:$'` on this file: 85, in 6 files, no new file, across every answer; one set of answers applies at most 49. Each before was matched once in its real file on 2026-12-22, or in the file as the items before it leave it. Three sets were applied in order to copies of the real tree, S10-15 left out: A to both, B to both, and C to G76 with B to G77. Nothing is applied to the real files.

The amend-or-supersede rule (grill-me step 7): A or B to G76 widens DEC-040 and reverses nothing, so the file is amended in place, with G76's options as rows of their own and a change log line, goes back to graded none, and gets a new track-record row, as it was decided on an earlier day. C keeps D40's check at naming, so DEC-040 does not change. A to G77 brings rule 17 into line with D56, so no decision file changes; B narrows DEC-054, which is amended the same way and gets a new row, as DEC-055's amended call did on the same day.

| File | Items | Edits |
|---|---|---|
| `prds/RISK-001-guide-calendar-sync.md` | S10-1, S10-2, S10-7, S10-10, S10-11 | 11 |
| `prds/PRD-001-guide-calendar-sync.md` | S10-2, S10-5, S10-7, S10-10, S10-11, S10-14 | 26 |
| `decisions/DEC-040-award-scope-and-expiry.md` | S10-3, S10-8 | 18 |
| `record/track-record.md` | S10-4, S10-9, S10-13 | 3 |
| `prds/PRD-001-grill.md` | S10-6, S10-7, S10-10, S10-11, S10-15 | 18 |
| `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md` | S10-12 | 9 |

## The items

#### S10-1. RISK-001: session 10 in the header and baseline

From: step 7: a PRD change re-reads the register.

On any answer. Session 10 changes PRD-001, so the header and baseline name sessions 2 to 10. Each answer's item below adds what it changes in a row, and a clause to this change log line.

Header, Subject (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 9 (PRD-001 D18 to D61). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

After:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 10 (PRD-001 D18 to D61). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

Output contract, Baseline (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 9, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 10, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Grill session 10 (RUN-2026-12-22-30), G76 and G77, on Sam Rivera's yes: the header and the baseline name PRD-001 at approved after grill sessions 2 to 10. Risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

#### S10-2. Amber: PRD-001 on A to G76: an edit past the expiry is refused

From: G76, on A; the second source check of STORY-022 in RUN-2026-12-22-22.

Only if you answer A to G76. Rule 15 gains the edit check and a tester line; D40 says the check runs at naming and on an edit, with G76 in its Who and when and Turned down; RISK-001's R27 control names it. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 15, first sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
so is a guide whose award expires before the departure ends (PRD-001 D40).
```

After:

```text
so is a guide whose award expires before the departure ends (PRD-001 D40), and an edit to the date, start time or length of a departure that names a guide is refused when it would end the departure after that guide's award expires: the editor sees "The named guide's award expires before this departure would end, so this change cannot be saved." and the departure stays as it was (PRD-001 D40).
```

Amber, rules, rule 15, tester lines (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
a tester who names a guide with no qualification on record finds the same, with that reason (PRD-001 D39);
```

After:

```text
a tester who names a guide with no qualification on record finds the same, with that reason (PRD-001 D39); a tester who moves a departure that names a guide so that it ends after that guide's award expires finds the departure unchanged (PRD-001 D40; open: Q11);
```

Amber, decisions, D40 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D40 · Q11 also asks whether the records hold each award's scope at the level trips are sold and its expiry date, and what the yearly check does on a lapse; if they hold expiry, rule 15 refuses an award that expires before the departure ends.**
```

After:

```text
**PRD-001 D40 · Q11 also asks whether the records hold each award's scope at the level trips are sold and its expiry date, and what the yearly check does on a lapse; if they hold expiry, rule 15 refuses an award that expires before the departure ends, judged when the office names the guide and again when it edits the departure's date, start time or length, which is refused if it would carry the departure past that expiry.**
```

Amber, decisions, D40 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G40, safety, rule 15 and Q11, in Sam Rivera's own words. Whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, is deferred into Q11 and comes back to Sam Rivera with its answer, by 2027-02-26. Q11 also asks what the yearly check does on lapsed insurance. It replaces session 2's assumption that a lapse after naming is left to the yearly check.
```

After:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G40, safety, rule 15 and Q11, in Sam Rivera's own words. Whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, is deferred into Q11 and comes back to Sam Rivera with its answer, by 2027-02-26. Q11 also asks what the yearly check does on lapsed insurance. It replaces session 2's assumption that a lapse after naming is left to the yearly check. Widened in grill session 10, G76, safety, rules 2 and 15, D20 and D41, from the second source check of STORY-022 in RUN-2026-12-22-22: an edit after naming could carry a departure past the named guide's expiry, the case this Why names.
```

Amber, decisions, D40 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Turned down: the recommended answer, which also closed a lapsed guide's departures now (decided before any file says what the yearly check does); widen Q11 only, and decide the rest when it answers; leave the lapse to the yearly check, as session 2 assumed.
```

After:

```text
Turned down: the recommended answer, which also closed a lapsed guide's departures now (decided before any file says what the yearly check does); widen Q11 only, and decide the rest when it answers; leave the lapse to the yearly check, as session 2 assumed; for G76, the edit saved and the departure closed to new bookings until a guide whose award covers it is named (a new close, with bookings already made left on a departure whose guide's award lapses), and expiry judged at naming only (the case D40's Why names).
```

R27, control (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
rule 15 refuses a guide whose award expires before the departure ends, if the sign-up records hold expiry (PRD-001 D40; open: Q11)
```

After:

```text
rule 15 refuses a guide whose award expires before the departure ends, and an edit that would carry a named departure past it, if the sign-up records hold expiry (PRD-001 D40; open: Q11)
```

RISK-001 change log line, a clause (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
after grill sessions 2 to 10. Risk, likelihood and impact words stay as the lenses rated them, for the next review.
```

After:

```text
after grill sessions 2 to 10; R27's control names rule 15's check on an edit of a named departure's date, start time or length (G76). Risk, likelihood and impact words stay as the lenses rated them, for the next review.
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 15 and Decision D40: an edit to the date, start time or length of a departure that names a guide is refused when it would end the departure after that guide's award expires, with the editor's line and a tester line. Grill session 10, G76, from the second source check of STORY-022 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-30, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S10-3. DEC-040 amended on A to G76

From: G76, on A; step 7: a widening amends the file.

Only if you answer A to G76. A widens DEC-040's check to an edit and reverses nothing, so the file is amended, with G76's options as rows of their own and a change log line, and goes back to graded none. Its confidence stays low (0.4), under DEC-021 (0.4) and Q11. Your answer is quoted at the apply.

Decision (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
If the records hold expiry, rule 15 refuses an award that expires before the departure ends. Whether a lapse found
```

After:

```text
If the records hold expiry, rule 15 refuses an award that expires before the departure ends. The same check runs when the office edits the date, start time or length of a departure that names a guide: an edit that would end the departure after that guide's award expires is refused, and the departure stays as it was. Whether a lapse found
```

Decided by (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-21, in grill session 4, G40, safety. Carried in PRD-001 D40, rule 15, row 9 of who may change it, Q11 and Risks (Safety).
```

After:

```text
Decided by Sam Rivera, 2026-12-21, in grill session 4, G40, safety. Carried in PRD-001 D40, rule 15, row 9 of who may change it, Q11 and Risks (Safety). Widened by Sam Rivera, 2026-12-22, in grill session 10, G76, safety, from the second source check of STORY-022 in RUN-2026-12-22-22.
```

Options, three new rows after C (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
| C | Leave the lapse to the yearly check, as session 2 assumed | An award that lapses before a departure passes [I] |
```

After:

```text
| C | Leave the lapse to the yearly check, as session 2 assumed | An award that lapses before a departure passes [I] |
| G76 A | For G76, rule 15's expiry check runs again on the edit: an edit to the date, start time or length of a departure that names a guide is refused when it would end the departure after that guide's award expires. The editor sees "The named guide's award expires before this departure would end, so this change cannot be saved." and the departure stays as it was. | One more check on an edit, and an office that must name another guide before it moves the departure. [I] |
| G76 B | For G76, the edit is saved, and the departure closes to new bookings until a guide whose award covers it is named, as rule 11 closes a leaver's. | A new close to build, and bookings already made left on a departure whose guide's award lapses. [I] |
| G76 C | For G76, judge expiry at naming only, as D40 reads now: an edit after naming is not judged again for expiry, and rule 15 says so. | An edit after naming can carry a departure past the guide's expiry, the case D40's Why names, and the office must catch it itself. [I] |
```

The choice (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
Sam Rivera's own answer, between A and B: the expiry check now, the close at the yearly check not yet. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "My own. Widen Q11 to both, scope and expiry, now. If the records hold expiry, rule 15 refuses an award that expires before the departure ends. I am not deciding yet that a lapse found at the yearly check closes a guide's departures: no file says what that check does today when it finds a lapse, and the close reaches past calendar sync into a check the strategy keeps as it is. Q11 asks what the yearly check does, and the close comes back to me with that answer." [E: Sam Rivera, 2026-12-21]
```

After:

```text
Sam Rivera's own answer, between A and B: the expiry check now, the close at the yearly check not yet. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "My own. Widen Q11 to both, scope and expiry, now. If the records hold expiry, rule 15 refuses an award that expires before the departure ends. I am not deciding yet that a lapse found at the yearly check closes a guide's departures: no file says what that check does today when it finds a lapse, and the close reaches past calendar sync into a check the strategy keeps as it is. Q11 asks what the yearly check does, and the close comes back to me with that answer." [E: Sam Rivera, 2026-12-21]

At G76, option G76 A in the table above, an edit past the named guide's expiry is refused. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-30/sam-review.md`: "<Sam Rivera's answer to G76, word for word>" [E: Sam Rivera, 2026-12-22]
```

Output contract, Trade-off (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
| Trade-off | A guide whose award lapses after naming can still lead until the yearly check, and what that check does is unknown until Q11 is answered. [I] |
```

After:

```text
| Trade-off | A guide whose award lapses after naming can still lead until the yearly check, and what that check does is unknown until Q11 is answered. [I] Since G76, an office that moves a departure past the named guide's expiry must name another guide first. [I] |
```

Frontmatter, `sources` (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, context/glossary.md, factory/runs/RUN-2026-12-21-15/drafts.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, context/glossary.md, factory/runs/RUN-2026-12-21-15/drafts.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review.md]
```

Frontmatter, `graded` (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Frontmatter, `evidence` (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
evidence: 0.50
```

After:

```text
evidence: 0.41
```

Change log, new top line (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision, Decided by, Options, The choice and Trade-off: the expiry check runs again when the office edits a named departure's date, start time or length, and an edit that would carry it past the guide's expiry is refused (PRD-001 D40), from PRD-001's grill session 10, G76, and the second source check of STORY-022 in RUN-2026-12-22-22, drafted in RUN-2026-12-22-30, on Sam Rivera's yes; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.

```

#### S10-4. The track record on A to G76: DEC-040's widened call

From: step 7 and the track record rule: a root decision amended on a later day gets a new row.

Only if you answer A to G76. DEC-040 was decided on 2026-12-21, so its widened call gets a new row of this date after the last row; the earlier row stays as it was called.

A new last row, DEC-040 (`record/track-record.md`):

Before:

```text
| 2026-12-22 | verify-before-send | MOD-001 | Pass at model (regrade after RUN-2026-12-22-19): all five RUN-2026-12-22-19 findings fixed; every walk row recomputed and 382 pairs recounted; four minors (INV-10 step 17 starts from no stated state, so B's first count reads 1 where step 16 gives 2; evidence 0.71 not 0.72, with 7 assumed not 5; three stale "wait" lines, at the reconciliation note, the trade-off and the walks note; INV-3 against D5 and INV-4 against D25 left out). R6 and R17 rest on DEC-028 and DEC-055, which wait for re-grades after the RUN-2026-12-22-28 fail | medium | 2027-01-21 | open | RUN-2026-12-22-29 |
```

After:

```text
| 2026-12-22 | verify-before-send | MOD-001 | Pass at model (regrade after RUN-2026-12-22-19): all five RUN-2026-12-22-19 findings fixed; every walk row recomputed and 382 pairs recounted; four minors (INV-10 step 17 starts from no stated state, so B's first count reads 1 where step 16 gives 2; evidence 0.71 not 0.72, with 7 assumed not 5; three stale "wait" lines, at the reconciliation note, the trade-off and the walks note; INV-3 against D5 and INV-4 against D25 left out). R6 and R17 rest on DEC-028 and DEC-055, which wait for re-grades after the RUN-2026-12-22-28 fail | medium | 2027-01-21 | open | RUN-2026-12-22-29 |
| 2026-12-22 | grill-me | DEC-040 | Q11 asks each award's scope and expiry; if the records hold expiry, an award that expires before the departure ends is refused at the naming, and an edit of the departure's date, start time or length that would carry it past that expiry is refused | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-30; PRD-001 D40 as widened, grill session 10, G76; replaces the DEC-040 row of 2026-12-21 |
```

#### S10-5. Amber: PRD-001 on A to G77: held seats told at a naming, bookings or not

From: G77, on A; the second source check of STORY-023 in RUN-2026-12-22-22.

Only if you answer A to G77. Rule 17's held-seat telling and mark at a naming run on any departure rule 11 closed, with bookings or not, as D56 and DEC-054 already read; D56's Who and when records G77. DEC-054 and RISK-001 do not change. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 17, first sentence, the held-seat clause (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
when it names a guide, it also tells each traveller whose seat was held before the close and whose hold still runs
```

After:

```text
when it names a guide on any departure rule 11 closed, with bookings or not, it also tells each traveller whose seat was held before the close and whose hold still runs
```

Amber, decisions, D56 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-22, in writing, grill session 6, G63, edges, rules 11 and 17, D44, D49 and D55, a question Sam Rivera raised on reading session 6, answered in round 3 of RUN-2026-12-22-9: "A to both". [E: Sam Rivera, 2026-12-22]
```

After:

```text
Who and when: Sam Rivera, 2026-12-22, in writing, grill session 6, G63, edges, rules 11 and 17, D44, D49 and D55, a question Sam Rivera raised on reading session 6, answered in round 3 of RUN-2026-12-22-9: "A to both". [E: Sam Rivera, 2026-12-22] In grill session 10, G77, edges, rules 11 and 17, from the second source check of STORY-023 in RUN-2026-12-22-22: the telling and mark reach a departure with held seats and no bookings, as D56 reads; rule 17 follows it.
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 17 and Decision D56: at a naming, the office tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, on any departure rule 11 closed, with bookings or not, as D56 reads. Grill session 10, G77, from the second source check of STORY-023 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-30, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S10-6. Session 10 in the grill record

From: step 6.

On any answer. Session 10 goes after session 9's last confirmation, drafted on A to both questions. On another answer, that answer's item below changes the lines it touches.

Session 10, appended after the last line (`prds/PRD-001-grill.md`):

Before:

```text
Sam Rivera, 2026-12-22, after round 3 of RUN-2026-12-22-26, having read session 9 top to bottom on the real file again: "I've read session 9 again as it now stands, round 3 included. G71's turn in the transcript shows DEC-002-C1 word for word, and my answer that A stands is recorded there and in the decisions reached, as I wrote it. G73's lines read as kept, in D60. D21 carries open: Q16, and D5 and D25 name the options G72 and G71 turned down, in the lines I said yes to, and the changes made name them. DEC-006 and DEC-028 hold G72's and G71's options as their own rows, at graded none until their re-grades. The header names round 2's and round 3's drafts and where G71 was put again. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Sam Rivera, 2026-12-22, after round 3 of RUN-2026-12-22-26, having read session 9 top to bottom on the real file again: "I've read session 9 again as it now stands, round 3 included. G71's turn in the transcript shows DEC-002-C1 word for word, and my answer that A stands is recorded there and in the decisions reached, as I wrote it. G73's lines read as kept, in D60. D21 carries open: Q16, and D5 and D25 name the options G72 and G71 turned down, in the lines I said yes to, and the changes made name them. DEC-006 and DEC-028 hold G72's and G71's options as their own rows, at graded none until their re-grades. The header names round 2's and round 3's drafts and where G71 was put again. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 10 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the two places the second source check in RUN-2026-12-22-22 found where PRD-001's own lines give opposite results · Answered by: Sam Rivera, in writing · Branches: 2 walked, 2 asked, none open · Gap lenses: rules 2, 11, 15 and 17, D20, D40, D41, D56 and Q11 walked over two passes: the first settled the cases listed under Decisions reached from sources, the second added nothing
Every turn, with each conflict word for word, each question's options, the floors it touches word for word and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-30/grill-transcript.md`. The conflicts are quoted from the second source checks of STORY-022 and STORY-023 in `factory/runs/RUN-2026-12-22-22/source-check/second/`. G76 and G77 were put to Sam Rivera in `factory/runs/RUN-2026-12-22-30/sam-round-1.md` and answered in `factory/runs/RUN-2026-12-22-30/sam-review.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-30/drafts.md`.
Not settled here: Q11, whether the sign-up records hold expiry, on which rule 15's check runs; the re-grade of any decision file this session amends; MOD-001's walk of rules 15 and 17 as session 10 leaves them, which the model station walks; the story lines that quote the changed lines, which go to prd-to-stories; and the story pointers in DEC-051, DEC-055 and DEC-056, which wait for the stories.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G76 | Safety · rules 2 and 15, D20, D40, D41 · STORY-022 | After the office names a guide, it can still edit the departure's date, start time or length (D20), and only an activity edit is refused (D41). If an edit carries the departure past the named guide's award expiry, what happens? | Rule 15's expiry check runs again on a date, start time or length edit, and refuses one past the expiry | A | taken | PRD-001 D40 (DEC-040 amended) |
| G77 | Edges · rules 11 and 17, D56 · STORY-023 | Rule 17 sets the telling and marking of held seats at a naming inside a sentence that starts "When rule 11 closes a departure that has bookings". D56 and DEC-054 have no bookings condition. On a departure with held seats and no bookings, does the office tell those travellers and mark their seats at the naming? | Yes, as D56 reads: on any departure rule 11 closed, with bookings or not | A | taken | PRD-001 D56 |

### Decisions reached
- Safety, rule 15: an edit to the date, start time or length of a departure that names a guide is refused when it would end the departure after that guide's award expires, and the departure stays as it was (G76, PRD-001 D40; `decisions/DEC-040-award-scope-and-expiry.md`, amended).
- Edges, rule 17: at a naming, the office tells each traveller whose seat was held before the close and whose hold still runs, and marks the seat as told, on any departure rule 11 closed, with bookings or not (G77, PRD-001 D56).
- Settled from sources in the lens walk for G76, with no question: an edit that leaves the departure ending on or before the expiry is saved, and overlap is judged again at once (D20); an edit that moves the departure earlier is saved; an office that names another guide whose award covers the new end can then make the edit; where the records hold no expiry, the check does not run, as rule 15 reads (open: Q11); a departure closed under rule 11 names no guide, so no expiry check runs on its edit; a refused edit changes nothing, so no overlap is judged again.
- Settled from sources in the lens walk for G77, with no question: on a departure with held seats only, rule 11's list already orders those seats, and its reminder covers it; the balance alert does not arise without a balance; a hold that has run out by the naming is not told, as D56 reads "whose hold still runs"; the seven-day step already runs with bookings or not (session 9).

### Calls made for the owner (provisional, veto welcome)
- G76's refusal line is drafted words, for Sam Rivera to keep or change; G76 widens D40, a root decision, so DEC-040 is amended and gets a new track-record row.
- G77 brings rule 17 into line with D56, so no decision file changes.

### Deferred, each with an owner
- Carried without a question: PRD-001 Q1, Q2, Q3 and Q6 to Q16, each with its owner and date.

### Assumptions now on the record
- None new.

### Changes made to the PRD
- [x] G76: S10-2 of `factory/runs/RUN-2026-12-22-30/drafts.md`: rule 15, D40 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-30/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] G77: S10-5 of `factory/runs/RUN-2026-12-22-30/drafts.md`: rule 17, D56 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-30/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S10-14 of `factory/runs/RUN-2026-12-22-30/drafts.md`: the evidence share and its change log line, on Sam Rivera's yes.

### Sharpest remaining risk
G76's answer works only if the sign-up records hold each award's expiry, which no file says yet (Q11), so until Q11 is answered an edit can still carry a departure past a lapse no record shows. Confidence that D40 holds as session 10 leaves it: low (0.4), no higher than DEC-040 (0.4) or Q11 (0.4); Q11's answer by 2027-02-26 would lower it, or raise it no higher than those allow.

### Confirmation
Not yet given. Sam Rivera confirms session 10 after G76 and G77 are answered and the changes are applied, having read it top to bottom on the real file.
```

Frontmatter, `sources` (`prds/PRD-001-grill.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review.md]
```

#### S10-7. Amber: PRD-001 on B to G76: an edit past the expiry closes the departure

From: G76, on B; the second source check of STORY-022 in RUN-2026-12-22-22.

Only if you answer B to G76, in place of S10-2. Rule 15 gains the close and a tester line; D40, R27's control and the grill record follow. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 15, first sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
so is a guide whose award expires before the departure ends (PRD-001 D40).
```

After:

```text
so is a guide whose award expires before the departure ends (PRD-001 D40), and an edit to the date, start time or length of a departure that names a guide, if it would end the departure after that guide's award expires, is saved and closes the departure to new bookings until the office names a guide whose award covers it, and the office is told why (PRD-001 D40).
```

Amber, rules, rule 15, tester lines (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
a tester who names a guide with no qualification on record finds the same, with that reason (PRD-001 D39);
```

After:

```text
a tester who names a guide with no qualification on record finds the same, with that reason (PRD-001 D39); a tester who moves a departure that names a guide so that it ends after that guide's award expires finds the edit saved, the departure closed to new bookings and the office told why (PRD-001 D40; open: Q11);
```

Amber, decisions, D40 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D40 · Q11 also asks whether the records hold each award's scope at the level trips are sold and its expiry date, and what the yearly check does on a lapse; if they hold expiry, rule 15 refuses an award that expires before the departure ends.**
```

After:

```text
**PRD-001 D40 · Q11 also asks whether the records hold each award's scope at the level trips are sold and its expiry date, and what the yearly check does on a lapse; if they hold expiry, rule 15 refuses an award that expires before the departure ends, judged when the office names the guide and again when it edits the departure's date, start time or length; an edit that carries the departure past that expiry is saved and closes it to new bookings until a guide whose award covers it is named.**
```

Amber, decisions, D40 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G40, safety, rule 15 and Q11, in Sam Rivera's own words. Whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, is deferred into Q11 and comes back to Sam Rivera with its answer, by 2027-02-26. Q11 also asks what the yearly check does on lapsed insurance. It replaces session 2's assumption that a lapse after naming is left to the yearly check.
```

After:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G40, safety, rule 15 and Q11, in Sam Rivera's own words. Whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, is deferred into Q11 and comes back to Sam Rivera with its answer, by 2027-02-26. Q11 also asks what the yearly check does on lapsed insurance. It replaces session 2's assumption that a lapse after naming is left to the yearly check. Widened in grill session 10, G76, safety, rules 2 and 15, D20 and D41, from the second source check of STORY-022 in RUN-2026-12-22-22: an edit after naming could carry a departure past the named guide's expiry, the case this Why names.
```

Amber, decisions, D40 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Turned down: the recommended answer, which also closed a lapsed guide's departures now (decided before any file says what the yearly check does); widen Q11 only, and decide the rest when it answers; leave the lapse to the yearly check, as session 2 assumed.
```

After:

```text
Turned down: the recommended answer, which also closed a lapsed guide's departures now (decided before any file says what the yearly check does); widen Q11 only, and decide the rest when it answers; leave the lapse to the yearly check, as session 2 assumed; for G76, the edit refused, the recommended answer (an office must name another guide before it moves the departure), and expiry judged at naming only (the case D40's Why names).
```

R27, control (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
rule 15 refuses a guide whose award expires before the departure ends, if the sign-up records hold expiry (PRD-001 D40; open: Q11)
```

After:

```text
rule 15 refuses a guide whose award expires before the departure ends, and closes a named departure an edit carries past it, if the sign-up records hold expiry (PRD-001 D40; open: Q11)
```

RISK-001 change log line, a clause (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
after grill sessions 2 to 10. Risk, likelihood and impact words stay as the lenses rated them, for the next review.
```

After:

```text
after grill sessions 2 to 10; R27's control names the close on an edit that carries a named departure past the guide's expiry (G76). Risk, likelihood and impact words stay as the lenses rated them, for the next review.
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 15 and Decision D40: an edit to the date, start time or length of a departure that names a guide, if it would end the departure after that guide's award expires, is saved and closes the departure to new bookings until a guide whose award covers it is named, with a tester line. Grill session 10, G76, from the second source check of STORY-022 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-30, as an amend-approved-artifact, on Sam Rivera's yes.

```

Grill record, session 10, G76 row (`prds/PRD-001-grill.md`):

Before:

```text
| G76 | Safety · rules 2 and 15, D20, D40, D41 · STORY-022 | After the office names a guide, it can still edit the departure's date, start time or length (D20), and only an activity edit is refused (D41). If an edit carries the departure past the named guide's award expiry, what happens? | Rule 15's expiry check runs again on a date, start time or length edit, and refuses one past the expiry | A | taken | PRD-001 D40 (DEC-040 amended) |
```

After:

```text
| G76 | Safety · rules 2 and 15, D20, D40, D41 · STORY-022 | After the office names a guide, it can still edit the departure's date, start time or length (D20), and only an activity edit is refused (D41). If an edit carries the departure past the named guide's award expiry, what happens? | Rule 15's expiry check runs again on a date, start time or length edit, and refuses one past the expiry | B | overruled | PRD-001 D40 (DEC-040 amended) |
```

Grill record, session 10, Decisions reached, G76 (`prds/PRD-001-grill.md`):

Before:

```text
- Safety, rule 15: an edit to the date, start time or length of a departure that names a guide is refused when it would end the departure after that guide's award expires, and the departure stays as it was (G76, PRD-001 D40; `decisions/DEC-040-award-scope-and-expiry.md`, amended).
```

After:

```text
- Safety, rule 15: an edit to the date, start time or length of a departure that names a guide, if it would end the departure after that guide's award expires, is saved and closes the departure to new bookings until the office names a guide whose award covers it, and the office is told why (G76, PRD-001 D40; `decisions/DEC-040-award-scope-and-expiry.md`, amended).
```

Grill record, session 10, Decisions reached, G76 lens walk (`prds/PRD-001-grill.md`):

Before:

```text
- Settled from sources in the lens walk for G76, with no question: an edit that leaves the departure ending on or before the expiry is saved, and overlap is judged again at once (D20); an edit that moves the departure earlier is saved; an office that names another guide whose award covers the new end can then make the edit; where the records hold no expiry, the check does not run, as rule 15 reads (open: Q11); a departure closed under rule 11 names no guide, so no expiry check runs on its edit; a refused edit changes nothing, so no overlap is judged again.
```

After:

```text
- Settled from sources in the lens walk for G76, with no question: an edit that leaves the departure ending on or before the expiry is saved with no close, and overlap is judged again at once (D20); naming a guide whose award covers the new end lifts the close; where the records hold no expiry, the check does not run, as rule 15 reads (open: Q11); a departure closed under rule 11 names no guide, so no expiry check runs on its edit. Whether travellers already booked are told of such a close no source settles, and it comes back to Sam Rivera as G78 in round 2.
```

Grill record, session 10, Calls made, G76 (`prds/PRD-001-grill.md`):

Before:

```text
- G76's refusal line is drafted words, for Sam Rivera to keep or change; G76 widens D40, a root decision, so DEC-040 is amended and gets a new track-record row.
```

After:

```text
- G76's close is drafted on rule 11's close, for Sam Rivera to keep or change; G76 widens D40, a root decision, so DEC-040 is amended and gets a new track-record row.
```

Grill record, session 10, Changes made, G76 (`prds/PRD-001-grill.md`):

Before:

```text
- [x] G76: S10-2 of `factory/runs/RUN-2026-12-22-30/drafts.md`: rule 15, D40 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-30/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] G76: S10-7 of `factory/runs/RUN-2026-12-22-30/drafts.md`: rule 15, D40 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-30/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

#### S10-8. DEC-040 amended on B to G76

From: G76, on B; step 7: a widening amends the file.

Only if you answer B to G76, in place of S10-3. B widens DEC-040's check to an edit, so the file is amended, with G76's options as rows of their own, and goes back to graded none. Its confidence stays low (0.4).

Decision (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
If the records hold expiry, rule 15 refuses an award that expires before the departure ends. Whether a lapse found
```

After:

```text
If the records hold expiry, rule 15 refuses an award that expires before the departure ends. The same check runs when the office edits the date, start time or length of a departure that names a guide: an edit that would end the departure after that guide's award expires is saved, and the departure closes to new bookings until the office names a guide whose award covers it. Whether a lapse found
```

Decided by (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-21, in grill session 4, G40, safety. Carried in PRD-001 D40, rule 15, row 9 of who may change it, Q11 and Risks (Safety).
```

After:

```text
Decided by Sam Rivera, 2026-12-21, in grill session 4, G40, safety. Carried in PRD-001 D40, rule 15, row 9 of who may change it, Q11 and Risks (Safety). Widened by Sam Rivera, 2026-12-22, in grill session 10, G76, safety, from the second source check of STORY-022 in RUN-2026-12-22-22.
```

Options, three new rows after C (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
| C | Leave the lapse to the yearly check, as session 2 assumed | An award that lapses before a departure passes [I] |
```

After:

```text
| C | Leave the lapse to the yearly check, as session 2 assumed | An award that lapses before a departure passes [I] |
| G76 A | For G76, rule 15's expiry check runs again on the edit: an edit to the date, start time or length of a departure that names a guide is refused when it would end the departure after that guide's award expires. The editor sees "The named guide's award expires before this departure would end, so this change cannot be saved." and the departure stays as it was. | One more check on an edit, and an office that must name another guide before it moves the departure. [I] |
| G76 B | For G76, the edit is saved, and the departure closes to new bookings until a guide whose award covers it is named, as rule 11 closes a leaver's. | A new close to build, and bookings already made left on a departure whose guide's award lapses. [I] |
| G76 C | For G76, judge expiry at naming only, as D40 reads now: an edit after naming is not judged again for expiry, and rule 15 says so. | An edit after naming can carry a departure past the guide's expiry, the case D40's Why names, and the office must catch it itself. [I] |
```

The choice (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
Sam Rivera's own answer, between A and B: the expiry check now, the close at the yearly check not yet. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "My own. Widen Q11 to both, scope and expiry, now. If the records hold expiry, rule 15 refuses an award that expires before the departure ends. I am not deciding yet that a lapse found at the yearly check closes a guide's departures: no file says what that check does today when it finds a lapse, and the close reaches past calendar sync into a check the strategy keeps as it is. Q11 asks what the yearly check does, and the close comes back to me with that answer." [E: Sam Rivera, 2026-12-21]
```

After:

```text
Sam Rivera's own answer, between A and B: the expiry check now, the close at the yearly check not yet. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "My own. Widen Q11 to both, scope and expiry, now. If the records hold expiry, rule 15 refuses an award that expires before the departure ends. I am not deciding yet that a lapse found at the yearly check closes a guide's departures: no file says what that check does today when it finds a lapse, and the close reaches past calendar sync into a check the strategy keeps as it is. Q11 asks what the yearly check does, and the close comes back to me with that answer." [E: Sam Rivera, 2026-12-21]

At G76, option G76 B in the table above, an edit past the named guide's expiry is saved and closes the departure. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-30/sam-review.md`: "<Sam Rivera's answer to G76, word for word>" [E: Sam Rivera, 2026-12-22]
```

Output contract, Trade-off (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
| Trade-off | A guide whose award lapses after naming can still lead until the yearly check, and what that check does is unknown until Q11 is answered. [I] |
```

After:

```text
| Trade-off | A guide whose award lapses after naming can still lead until the yearly check, and what that check does is unknown until Q11 is answered. [I] Since G76, a departure the office moves past the named guide's expiry closes to new bookings, and bookings already made stay on it until a guide is named. [I] |
```

Frontmatter, `sources` (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, context/glossary.md, factory/runs/RUN-2026-12-21-15/drafts.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, context/glossary.md, factory/runs/RUN-2026-12-21-15/drafts.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review.md]
```

Frontmatter, `graded` (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Frontmatter, `evidence` (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
evidence: 0.50
```

After:

```text
evidence: 0.41
```

Change log, new top line (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision, Decided by, Options, The choice and Trade-off: the expiry check runs again when the office edits a named departure's date, start time or length, and an edit that carries it past the guide's expiry closes it to new bookings until a guide whose award covers it is named (PRD-001 D40), from PRD-001's grill session 10, G76, and the second source check of STORY-022 in RUN-2026-12-22-22, drafted in RUN-2026-12-22-30, on Sam Rivera's yes; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.

```

#### S10-9. The track record on B to G76: DEC-040's widened call

From: step 7 and the track record rule.

Only if you answer B to G76, in place of S10-4.

A new last row, DEC-040 (`record/track-record.md`):

Before:

```text
| 2026-12-22 | verify-before-send | MOD-001 | Pass at model (regrade after RUN-2026-12-22-19): all five RUN-2026-12-22-19 findings fixed; every walk row recomputed and 382 pairs recounted; four minors (INV-10 step 17 starts from no stated state, so B's first count reads 1 where step 16 gives 2; evidence 0.71 not 0.72, with 7 assumed not 5; three stale "wait" lines, at the reconciliation note, the trade-off and the walks note; INV-3 against D5 and INV-4 against D25 left out). R6 and R17 rest on DEC-028 and DEC-055, which wait for re-grades after the RUN-2026-12-22-28 fail | medium | 2027-01-21 | open | RUN-2026-12-22-29 |
```

After:

```text
| 2026-12-22 | verify-before-send | MOD-001 | Pass at model (regrade after RUN-2026-12-22-19): all five RUN-2026-12-22-19 findings fixed; every walk row recomputed and 382 pairs recounted; four minors (INV-10 step 17 starts from no stated state, so B's first count reads 1 where step 16 gives 2; evidence 0.71 not 0.72, with 7 assumed not 5; three stale "wait" lines, at the reconciliation note, the trade-off and the walks note; INV-3 against D5 and INV-4 against D25 left out). R6 and R17 rest on DEC-028 and DEC-055, which wait for re-grades after the RUN-2026-12-22-28 fail | medium | 2027-01-21 | open | RUN-2026-12-22-29 |
| 2026-12-22 | grill-me | DEC-040 | Q11 asks each award's scope and expiry; if the records hold expiry, an award that expires before the departure ends is refused at the naming, and an edit of the departure's date, start time or length that would carry it past that expiry closes it to new bookings until a guide whose award covers it is named | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-30; PRD-001 D40 as widened, grill session 10, G76; replaces the DEC-040 row of 2026-12-21 |
```

#### S10-10. Amber: PRD-001 on C to G76: expiry judged at naming only

From: G76, on C; the second source check of STORY-022 in RUN-2026-12-22-22.

Only if you answer C to G76, in place of S10-2 to S10-4. Rule 15 says an edit after naming is not judged again for expiry; D40 and the grill record follow; R27 names the gap. DEC-040 does not change, as C keeps its check at naming. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 15, first sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
so is a guide whose award expires before the departure ends (PRD-001 D40).
```

After:

```text
so is a guide whose award expires before the departure ends (PRD-001 D40), judged when the office names the guide only: an edit to the departure's date, start time or length after naming is not judged again for expiry (PRD-001 D40).
```

Amber, rules, rule 15, tester lines (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
a tester who names a guide with no qualification on record finds the same, with that reason (PRD-001 D39);
```

After:

```text
a tester who names a guide with no qualification on record finds the same, with that reason (PRD-001 D39); a tester who moves a departure that names a guide so that it ends after that guide's award expires finds the edit saved (PRD-001 D40);
```

Amber, decisions, D40 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D40 · Q11 also asks whether the records hold each award's scope at the level trips are sold and its expiry date, and what the yearly check does on a lapse; if they hold expiry, rule 15 refuses an award that expires before the departure ends.**
```

After:

```text
**PRD-001 D40 · Q11 also asks whether the records hold each award's scope at the level trips are sold and its expiry date, and what the yearly check does on a lapse; if they hold expiry, rule 15 refuses an award that expires before the departure ends, judged when the office names the guide only, not again on an edit of the departure.**
```

Amber, decisions, D40 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G40, safety, rule 15 and Q11, in Sam Rivera's own words. Whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, is deferred into Q11 and comes back to Sam Rivera with its answer, by 2027-02-26. Q11 also asks what the yearly check does on lapsed insurance. It replaces session 2's assumption that a lapse after naming is left to the yearly check.
```

After:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G40, safety, rule 15 and Q11, in Sam Rivera's own words. Whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, is deferred into Q11 and comes back to Sam Rivera with its answer, by 2027-02-26. Q11 also asks what the yearly check does on lapsed insurance. It replaces session 2's assumption that a lapse after naming is left to the yearly check. In grill session 10, G76, safety, rules 2 and 15, D20 and D41, from the second source check of STORY-022 in RUN-2026-12-22-22: an edit after naming is not judged again for expiry.
```

Amber, decisions, D40 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Turned down: the recommended answer, which also closed a lapsed guide's departures now (decided before any file says what the yearly check does); widen Q11 only, and decide the rest when it answers; leave the lapse to the yearly check, as session 2 assumed.
```

After:

```text
Turned down: the recommended answer, which also closed a lapsed guide's departures now (decided before any file says what the yearly check does); widen Q11 only, and decide the rest when it answers; leave the lapse to the yearly check, as session 2 assumed; for G76, the edit refused, the recommended answer (an office must name another guide before it moves the departure), and the edit saved with the departure closed until a guide whose award covers it is named (a new close).
```

R27, risk (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
for another reason, which only the yearly check finds, up to a year late, and what that check then does is open (Q11)
```

After:

```text
for another reason, which only the yearly check finds, up to a year late, and what that check then does is open (Q11); and, since G76, a departure an edit carries past its named guide's expiry, which rule 15 does not judge again (PRD-001 D40)
```

RISK-001 change log line, a clause (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
after grill sessions 2 to 10. Risk, likelihood and impact words stay as the lenses rated them, for the next review.
```

After:

```text
after grill sessions 2 to 10; R27's risk names a departure an edit carries past its named guide's expiry, which G76 leaves unjudged. Likelihood and impact words stay as the lenses rated them, for the next review.
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 15 and Decision D40: expiry is judged when the office names the guide only, and an edit to the departure's date, start time or length after naming is not judged again, with a tester line. Grill session 10, G76, from the second source check of STORY-022 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-30, as an amend-approved-artifact, on Sam Rivera's yes.

```

Grill record, session 10, G76 row (`prds/PRD-001-grill.md`):

Before:

```text
| G76 | Safety · rules 2 and 15, D20, D40, D41 · STORY-022 | After the office names a guide, it can still edit the departure's date, start time or length (D20), and only an activity edit is refused (D41). If an edit carries the departure past the named guide's award expiry, what happens? | Rule 15's expiry check runs again on a date, start time or length edit, and refuses one past the expiry | A | taken | PRD-001 D40 (DEC-040 amended) |
```

After:

```text
| G76 | Safety · rules 2 and 15, D20, D40, D41 · STORY-022 | After the office names a guide, it can still edit the departure's date, start time or length (D20), and only an activity edit is refused (D41). If an edit carries the departure past the named guide's award expiry, what happens? | Rule 15's expiry check runs again on a date, start time or length edit, and refuses one past the expiry | C | overruled | PRD-001 D40 |
```

Grill record, session 10, Decisions reached, G76 (`prds/PRD-001-grill.md`):

Before:

```text
- Safety, rule 15: an edit to the date, start time or length of a departure that names a guide is refused when it would end the departure after that guide's award expires, and the departure stays as it was (G76, PRD-001 D40; `decisions/DEC-040-award-scope-and-expiry.md`, amended).
```

After:

```text
- Safety, rule 15: expiry is judged when the office names the guide only; an edit to the departure's date, start time or length after naming is not judged again for expiry, and rule 15 says so (G76, PRD-001 D40).
```

Grill record, session 10, Decisions reached, G76 lens walk (`prds/PRD-001-grill.md`):

Before:

```text
- Settled from sources in the lens walk for G76, with no question: an edit that leaves the departure ending on or before the expiry is saved, and overlap is judged again at once (D20); an edit that moves the departure earlier is saved; an office that names another guide whose award covers the new end can then make the edit; where the records hold no expiry, the check does not run, as rule 15 reads (open: Q11); a departure closed under rule 11 names no guide, so no expiry check runs on its edit; a refused edit changes nothing, so no overlap is judged again.
```

After:

```text
- Settled from sources in the lens walk for G76, with no question: an edit after naming is saved, and overlap is judged again at once (D20), with no expiry check; where the records hold no expiry, nothing changes (open: Q11).
```

Grill record, session 10, Calls made, G76 (`prds/PRD-001-grill.md`):

Before:

```text
- G76's refusal line is drafted words, for Sam Rivera to keep or change; G76 widens D40, a root decision, so DEC-040 is amended and gets a new track-record row.
```

After:

```text
- G76 keeps D40's check at naming, as DEC-040 decided it, so DEC-040 does not change; rule 15 says so in drafted words, for Sam Rivera to keep or change.
```

Grill record, session 10, Changes made, G76 (`prds/PRD-001-grill.md`):

Before:

```text
- [x] G76: S10-2 of `factory/runs/RUN-2026-12-22-30/drafts.md`: rule 15, D40 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-30/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] G76: S10-10 of `factory/runs/RUN-2026-12-22-30/drafts.md`: rule 15, D40 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-30/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

Grill record, session 10, Sharpest remaining risk (`prds/PRD-001-grill.md`):

Before:

```text
G76's answer works only if the sign-up records hold each award's expiry, which no file says yet (Q11), so until Q11 is answered an edit can still carry a departure past a lapse no record shows. Confidence that D40 holds as session 10 leaves it: low (0.4), no higher than DEC-040 (0.4) or Q11 (0.4); Q11's answer by 2027-02-26 would lower it, or raise it no higher than those allow.
```

After:

```text
Under G76's answer, an edit after naming can carry a departure past the named guide's expiry, and only the office's own care catches it; and expiry is checked at all only if the sign-up records hold it, which no file says yet (Q11). Confidence that D40 holds as session 10 leaves it: low (0.4), no higher than DEC-040 (0.4) or Q11 (0.4); Q11's answer by 2027-02-26 would lower it, or raise it no higher than those allow.
```

#### S10-11. Amber: PRD-001 on B to G77: held seats told at a naming only with bookings

From: G77, on B; the second source check of STORY-023 in RUN-2026-12-22-22.

Only if you answer B to G77, in place of S10-5. Rule 17 already reads this way, so D56 is narrowed to match; RISK-001's control line and the grill record follow. PRD-001 stays approved with exactly these lines if you say yes.

Amber, decisions, D56 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D56 · When the office names a guide on a departure closed under rule 11, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, as it does a booking (D44); a traveller who then pays for the seat (D55) keeps the mark on the booking and gets D49's week to cancel, from being told or from paying, whichever comes later.**
```

After:

```text
**PRD-001 D56 · When the office names a guide on a departure closed under rule 11 that has bookings, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, as it does a booking (D44); a traveller who then pays for the seat (D55) keeps the mark on the booking and gets D49's week to cancel, from being told or from paying, whichever comes later.**
```

Amber, decisions, D56 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-22, in writing, grill session 6, G63, edges, rules 11 and 17, D44, D49 and D55, a question Sam Rivera raised on reading session 6, answered in round 3 of RUN-2026-12-22-9: "A to both". [E: Sam Rivera, 2026-12-22]
```

After:

```text
Who and when: Sam Rivera, 2026-12-22, in writing, grill session 6, G63, edges, rules 11 and 17, D44, D49 and D55, a question Sam Rivera raised on reading session 6, answered in round 3 of RUN-2026-12-22-9: "A to both". [E: Sam Rivera, 2026-12-22] Narrowed in grill session 10, G77, edges, rules 11 and 17, from the second source check of STORY-023 in RUN-2026-12-22-22: the telling and mark reach only a departure that has bookings, as rule 17 reads.
```

Amber, decisions, D56 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Turned down: Waypoint shows the new guide in the checkout before payment (changes the booking flow, against DEC-002 criterion 4); the week from being told only, as D49 reads for a booking (a traveller told before paying can lose most of it); no week (they chose after the naming, but held the seat with the first guide).
```

After:

```text
Turned down: Waypoint shows the new guide in the checkout before payment (changes the booking flow, against DEC-002 criterion 4); the week from being told only, as D49 reads for a booking (a traveller told before paying can lose most of it); no week (they chose after the naming, but held the seat with the first guide); for G77, the telling and mark on any departure rule 11 closed, with bookings or not, the recommended answer (one more case on the office's list).
```

Header, controls in place, a leaving (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
and at the naming each traveller whose hold still runs, marking the held seat
```

After:

```text
and at the naming on a departure with bookings each traveller whose hold still runs, marking the held seat
```

RISK-001 change log line, a clause (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
Grill session 10 (RUN-2026-12-22-30), G76 and G77, on Sam Rivera's yes: the header and the baseline
```

After:

```text
Grill session 10 (RUN-2026-12-22-30), G76 and G77, on Sam Rivera's yes: the header's control line for a leaving names the held-seat telling on a departure with bookings only (G77); the header and the baseline
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Decision D56: at a naming, the office tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, only on a departure rule 11 closed that has bookings, as rule 17 reads. Grill session 10, G77, from the second source check of STORY-023 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-30, as an amend-approved-artifact, on Sam Rivera's yes.

```

Grill record, session 10, G77 row (`prds/PRD-001-grill.md`):

Before:

```text
| G77 | Edges · rules 11 and 17, D56 · STORY-023 | Rule 17 sets the telling and marking of held seats at a naming inside a sentence that starts "When rule 11 closes a departure that has bookings". D56 and DEC-054 have no bookings condition. On a departure with held seats and no bookings, does the office tell those travellers and mark their seats at the naming? | Yes, as D56 reads: on any departure rule 11 closed, with bookings or not | A | taken | PRD-001 D56 |
```

After:

```text
| G77 | Edges · rules 11 and 17, D56 · STORY-023 | Rule 17 sets the telling and marking of held seats at a naming inside a sentence that starts "When rule 11 closes a departure that has bookings". D56 and DEC-054 have no bookings condition. On a departure with held seats and no bookings, does the office tell those travellers and mark their seats at the naming? | Yes, as D56 reads: on any departure rule 11 closed, with bookings or not | B | overruled | PRD-001 D56 (DEC-054 amended) |
```

Grill record, session 10, Decisions reached, G77 (`prds/PRD-001-grill.md`):

Before:

```text
- Edges, rule 17: at a naming, the office tells each traveller whose seat was held before the close and whose hold still runs, and marks the seat as told, on any departure rule 11 closed, with bookings or not (G77, PRD-001 D56).
```

After:

```text
- Edges, rule 17: at a naming, the held-seat telling and mark run only on a departure rule 11 closed that has bookings, as rule 17 reads, and D56 is narrowed to match (G77, PRD-001 D56; `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`, amended).
```

Grill record, session 10, Calls made, G77 (`prds/PRD-001-grill.md`):

Before:

```text
- G77 brings rule 17 into line with D56, so no decision file changes.
```

After:

```text
- G77 narrows D56, a root decision, so DEC-054 is amended and gets a new track-record row; rule 17 already reads this way.
```

Grill record, session 10, Changes made, G77 (`prds/PRD-001-grill.md`):

Before:

```text
- [x] G77: S10-5 of `factory/runs/RUN-2026-12-22-30/drafts.md`: rule 17, D56 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-30/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] G77: S10-11 of `factory/runs/RUN-2026-12-22-30/drafts.md`: D56 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-30/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

#### S10-12. DEC-054 amended on B to G77

From: G77, on B; step 7: a narrowing amends the file.

Only if you answer B to G77. B narrows DEC-054 to departures with bookings and reverses nothing, so the file is amended, with G77's options as rows of their own and a change log line, and goes back to graded none. Its confidence stays low (0.4).

Decision (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
When the office names a guide on a departure closed under rule 11, it also tells
```

After:

```text
When the office names a guide on a departure closed under rule 11 that has bookings, it also tells
```

Decided by (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-22, in writing (`factory/runs/RUN-2026-12-22-9/sam-review-3.md`), recorded in PRD-001's grill session 6, G63, edges, a question Sam Rivera raised on reading session 6. Carried in PRD-001 D56, rule 17 and Dependencies.
```

After:

```text
Decided by Sam Rivera, 2026-12-22, in writing (`factory/runs/RUN-2026-12-22-9/sam-review-3.md`), recorded in PRD-001's grill session 6, G63, edges, a question Sam Rivera raised on reading session 6. Carried in PRD-001 D56, rule 17 and Dependencies. Narrowed by Sam Rivera, 2026-12-22, in grill session 10, G77, edges, from the second source check of STORY-023 in RUN-2026-12-22-22.
```

Options, two new rows after the last (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
| Part 1 C, part 2 C | No telling beyond D38's refusal, and no week | The traveller who held a seat with the first guide [I] |
```

After:

```text
| Part 1 C, part 2 C | No telling beyond D38's refusal, and no week | The traveller who held a seat with the first guide [I] |
| G77 A | For G77, yes, as D56 reads: rule 17's held-seat telling and mark at a naming run on any departure rule 11 closed, with bookings or not. | One more case on the office's list. [I] |
| G77 B | For G77, no: D56 and DEC-054 are narrowed to departures with bookings, as rule 17 reads. | A traveller holding a seat on a departure with no bookings is not told of the new guide, though D49's reason reaches them: "They chose the first guide." [I] |
```

The choice (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
A to both parts, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-3.md`, as the transcript has it: "A to both". [E: Sam Rivera, 2026-12-22] The lean Sam Rivera gave with the question, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: "My lean is yes to both." [E: Sam Rivera, 2026-12-22]
```

After:

```text
A to both parts, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-3.md`, as the transcript has it: "A to both". [E: Sam Rivera, 2026-12-22] The lean Sam Rivera gave with the question, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: "My lean is yes to both." [E: Sam Rivera, 2026-12-22]

At G77, option G77 B in the table above, the telling and mark at a naming reach only a departure that has bookings, as rule 17 reads. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-30/sam-review.md`: "<Sam Rivera's answer to G77, word for word>" [E: Sam Rivera, 2026-12-22]
```

Output contract, Trade-off (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
| Trade-off | The office tells more travellers at a naming, and support honours a few more refunds, from a later date for those who pay after being told. [I] |
```

After:

```text
| Trade-off | The office tells more travellers at a naming, and support honours a few more refunds, from a later date for those who pay after being told. [I] Since G77, a traveller holding a seat on a departure with no bookings is not told at the naming. [I] |
```

Frontmatter, `sources` (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md, decisions/DEC-053-reopened-hold-can-be-paid.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/sam-review-3.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md, decisions/DEC-053-reopened-hold-can-be-paid.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/sam-review-3.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review.md]
```

Frontmatter, `graded` (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Frontmatter, `evidence` (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
evidence: 0.57
```

After:

```text
evidence: 0.50
```

Change log, new top line (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision, Decided by, Options, The choice and Trade-off: the telling and mark at a naming reach only a departure that has bookings, as rule 17 reads (PRD-001 D56), from PRD-001's grill session 10, G77, and the second source check of STORY-023 in RUN-2026-12-22-22, drafted in RUN-2026-12-22-30, on Sam Rivera's yes; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.

```

#### S10-13. The track record on B to G77: DEC-054's narrowed call

From: step 7 and the track record rule, as DEC-055's second row of 2026-12-22 was added.

Only if you answer B to G77. DEC-054's narrowed call gets a new row after the last row, as DEC-055's amended call did on the same day; the earlier row stays as it was called.

A new last row, DEC-054 (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-040 | Q11 asks each award's scope and expiry; if the records hold expiry, an award that expires before the departure ends is refused at the naming, and an edit of the departure's date, start time or length that would carry it past that expiry closes it to new bookings until a guide whose award covers it is named | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-30; PRD-001 D40 as widened, grill session 10, G76; replaces the DEC-040 row of 2026-12-21 |
```

After:

```text
| 2026-12-22 | grill-me | DEC-040 | Q11 asks each award's scope and expiry; if the records hold expiry, an award that expires before the departure ends is refused at the naming, and an edit of the departure's date, start time or length that would carry it past that expiry closes it to new bookings until a guide whose award covers it is named | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-30; PRD-001 D40 as widened, grill session 10, G76; replaces the DEC-040 row of 2026-12-21 |
| 2026-12-22 | grill-me | DEC-054 | At a naming after a leaving, on a departure that has bookings, the office tells each traveller whose hold still runs and marks the held seat; one who then pays gets D49's week, from being told or paying, whichever is later | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-30; PRD-001 D56 as narrowed, grill session 10, G77; follows the DEC-054 row of RUN-2026-12-22-9 |
```

#### S10-14. Amber: PRD-001: the evidence share

From: step 7.

On any answer. The evidence share is recounted once, after every PRD edit of this session; the figure shown is the count on A to both questions, and it is recounted on the answers given. PRD-001 stays approved with exactly these lines if you say yes.

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · The evidence share is recounted after grill session 10's edits: 124 cited, 116 inferred and 11 assumed, 0.49, as it was. Drafted in RUN-2026-12-22-30, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S10-15. Session 10's confirmation

From: step 8; asked last.

After every other item is applied, Sam Rivera reads session 10 top to bottom on the real file and confirms it in Sam Rivera's own words.

Session 10, Confirmation (after the apply) (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. Sam Rivera confirms session 10 after G76 and G77 are answered and the changes are applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 10 top to bottom on the real file: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

## Not drafted here

- MOD-001's walk of rules 15 and 17 goes to the domain-model station, which owns the file.
- The story lines that quote the changed lines go to prd-to-stories: STORY-022 AC4 and AC7, and STORY-023 AC1, AC4, AC5, E1, E4 and E5, as the source checks tag them.
- The story pointers in DEC-051, DEC-055 and DEC-056 wait for the stories.

## Checks on the copy

Run on 2026-12-22 on three copies of the real tree, each with S10-15 left out and stand-ins for Sam Rivera's answers: A to both questions; B to both; and C to G76 with B to G77. Between them they apply every item. [I]

- `node scripts/check-workspace.mjs`: the real tree has 12 problems: the grade gates of DEC-006, DEC-028, DEC-055 and DEC-057, each seen from both ends, and the four story pointers that wait for the stories. A to both adds 2, B to both adds 4, and C with B adds 2: each is the same grade gate, seen from both ends, for each decision file the answers amend (DEC-040 on A or B to G76, DEC-054 on B to G77), which clears at its re-grade. Nothing else names a file this session writes or changes. [I]
- `--hedges`, `--movers` and `--stale` on the ten changed or new files, on each copy: nothing. [I]
- `--unlabelled` on the same files: process lines only, in the form session 9 used (headings, item notes, question rows and lens-walk lines). [I]
- PRD-001's evidence share stays 0.49 (124 cited, 116 inferred, 11 assumed) on each copy, so its frontmatter line does not change and S10-14 has only its change log line. An amended DEC-040 falls from 0.50 to 0.41, and an amended DEC-054 from 0.57 to 0.50, as their new option rows are labelled inferred. [I]
- `node skills/prd-to-stories/scripts/check-set.mjs` on the stories: 13 findings, the same 13 as on the real tree, from the story re-cut; this session changes no story. [I]


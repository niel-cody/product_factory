---
id: RUN-2026-12-22-23-drafts-2
type: run
title: PRD-001 grill session 8 drafts, round 2, S8-10 to S8-14
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-23-round-2, RUN-2026-12-22-23-transcript, RUN-2026-12-22-22-review, PRD-001, PRD-001-grill, RISK-001, DEC-002, DEC-043, DEC-044, DEC-046, STORY-018, STORY-023, STORY-024]
sources: [factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-round-2.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, record/track-record.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-043-balance-after-a-leaving.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md, stories/STORY-023-show-the-office-whom-to-tell-after-a-guide-leaves.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 8 drafts, round 2, S8-10 to S8-14

In the story re-cut, Sam Rivera ruled R1-5, Waypoint raises both of support's alerts, and R1-6, the words of the office's message when a guide records their own leaving, in `factory/runs/RUN-2026-12-22-22/sam-review.md`. Stories cite them only from that run file, which the source check fails (`factory/runs/RUN-2026-12-22-22/sam-round-2.md`, S2-4). This round records them in session 8 as G69 and G70 and drafts a source for each: DEC-057 and D59 for R1-5, a root decision; D48's own entry for R1-6, which D48 records is not a root decision. It follows S8-9 in `sam-round-2.md`; S8-8, the confirmation, stays last.

Edits, counted with `grep -c '^Before:$'` on this file: 19, in 5 files, one of them new. Each before was matched once in its real file on 2026-12-22, after S8-1 to S8-7 were applied, or once in the text S8-9 leaves. The set, S8-9 first, was applied in order to a copy of the real tree. Nothing is applied to the real files.

| File | Items | Edits |
|---|---|---|
| `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md` | S8-10 | 1 |
| `record/track-record.md` | S8-10 | 1 |
| `prds/PRD-001-guide-calendar-sync.md` | S8-11, S8-12 | 8 |
| `prds/RISK-001-guide-calendar-sync.md` | S8-13 | 2 |
| `prds/PRD-001-grill.md` | S8-14 | 7 |

## The items

#### S8-10. DEC-057, a root decision for R1-5, and its track record row

From: G69, STORY-024 OQ1, your ruling R1-5 in RUN-2026-12-22-22.

Your ruling sets who raises the alerts that hold a balance and warn of a departure with no guide, a rule about money and safety, so it is a root decision. It narrows nothing in DEC-043, DEC-044 or DEC-046: it says who raises the alerts they already name. Your answer is quoted by command. You gave no figure; low (0.4) is recommended, at the cap of DEC-043, DEC-044 and DEC-046, each low (0.4). The row goes after the track record's last row. Goes with S8-11, which carries it in PRD-001.

New file (`decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`):

Before:

```text
(no file)
```

After:

```text
---
id: DEC-057
type: decision
title: Waypoint raises support's alerts after a leaving
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-043, DEC-044, DEC-046]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-043-balance-after-a-leaving.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md]
evidence: 0.58
updated: 2026-12-22
graded: none
light: amber
---

# Waypoint raises support's alerts after a leaving

## Decision

When rule 11 closes a departure and no guide is named, Waypoint raises both of support's alerts: three working days before a balance on the departure falls due (D43), and seven days before the departure starts (D46). Support's guidance covers what support does with each alert, not the alert itself.

Decided by Sam Rivera, 2026-12-22, in writing on STORY-024 OQ1 (`factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-5), recorded in PRD-001's grill session 8, G69, who and where. Carried in PRD-001 D59 and the Dependencies line, and in STORY-024. It says who raises the alert of `decisions/DEC-043-balance-after-a-leaving.md` and the seven-day step of `decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md`, and the alert shows the told mark of `decisions/DEC-044-booked-travellers-told-of-a-leaving.md`; it changes none of them.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- An alert reads what Waypoint already holds, whether a guide is named, a balance date and a start date, so it stores nothing new from a calendar and changes no booking or payment step; the floor holds. [I]
- Rule 17 reads: "If no guide is named three working days before a balance on such a departure falls due, support is alerted". [E: prds/PRD-001-guide-calendar-sync.md]
- D46 reads: "Seven days before a departure still closed under rule 11 starts, support asks the office to name a guide or cancel with a full refund". [E: prds/PRD-001-guide-calendar-sync.md]
- The story re-cut quoted the Dependencies line as it stood before G69, "**Support's guidance and alerts after a leaving**: the alert before a balance date and seven days before a start", and read it against rule 17 as a conflict: "The first reads as Waypoint's job, the second as a thing outside it." [E: factory/runs/RUN-2026-12-22-22/sam-round-1.md]
- Sam Rivera's answer notes that "the told mark is built in Waypoint too (STORY-023)". [E: factory/runs/RUN-2026-12-22-22/sam-review.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Waypoint raises both alerts, and STORY-024 stays in the build | A smaller build: one more story to build and run before the pilot [I] |
| B | Support's own process raises them, and STORY-024 drops to a line in support's guidance | Alerts support can act on: support cannot see that a departure has no guide named unless Waypoint tells it [I] |

## The choice

Option A. The round put it as an owner call, with no recommended answer. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-5: "Waypoint raises both alerts. Support cannot see that a departure has no guide named unless Waypoint tells it, and a traveller should not pay a balance, or turn up, for a trip nobody leads. The Dependencies line covers what support does with an alert, its guidance, not the alert itself." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before R1-5, rule 17 said "support is alerted" without saying by whom, and the Dependencies line listed the alert among support's guidance and alerts; STORY-024 OQ1 asked which. [E: factory/runs/RUN-2026-12-22-22/sam-round-1.md] |
| Trade-off | Waypoint builds and runs both alerts, so STORY-024 stays in the build; support's guidance covers only what it does with each. [I] |
| Confidence | Low (0.4), no higher than DEC-043 (0.4), whose alert it raises, DEC-046 (0.4), whose seven-day step it raises, or DEC-044 (0.4), whose told mark it shows. Support's answers at the week-six read would lower it, or raise it no higher than those allow. [I] |
| Check date | 2027-06-30: at the week-six read, Sam Rivera asks support whether each departure a leaving closed with no guide named raised its alert three working days before a balance date and seven days before its start, and whether support acted on each. |

## Change log

- 2026-12-22: written in RUN-2026-12-22-23 from PRD-001's grill session 8, G69, as a root decision of PRD-001 (D59), from STORY-024 OQ1 and Sam Rivera's ruling R1-5 in RUN-2026-12-22-22, on Sam Rivera's yes.

```

A new last row (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-055 | A closure whose lift D50 holds back for a read ends at that read as an edit's lift, uncounted, its mark gone, only while the departure is still clear of that time; if an edit has moved it back over the time by that read, the closure ends as a read's end and counts if it was never marked | medium (0.5) | 2027-06-30 | open | RUN-2026-12-22-23; PRD-001 D57 as amended, grill session 8, G67, from MOD-001 R17 |
```

After:

```text
| 2026-12-22 | grill-me | DEC-055 | A closure whose lift D50 holds back for a read ends at that read as an edit's lift, uncounted, its mark gone, only while the departure is still clear of that time; if an edit has moved it back over the time by that read, the closure ends as a read's end and counts if it was never marked | medium (0.5) | 2027-06-30 | open | RUN-2026-12-22-23; PRD-001 D57 as amended, grill session 8, G67, from MOD-001 R17 |
| 2026-12-22 | grill-me | DEC-057 | After a leaving, with no guide named, Waypoint raises both of support's alerts, three working days before a balance date and seven days before a start; support's guidance covers what it does with each | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-23; PRD-001 D59, grill session 8, G69, from STORY-024 OQ1, Sam Rivera's R1-5 in RUN-2026-12-22-22 |
```

#### S8-11. Amber: PRD-001: D59, and the Dependencies line names Waypoint's alert

From: G69, your ruling R1-5; step 7: a root decision gets a PRD entry.

You read no conflict with the PRD and asked for no PRD change. Two things still call for one. A root decision is added to the PRD's Decisions section, so DEC-057 gets D59. And the Dependencies line lists the alert itself as a dependency, beside lines that are not built; with your ruling the alert is Waypoint's, and the re-cut read the two as a conflict. The fix keeps the line's heading, so stories that cite it by name still find it, and says what support does with each alert. Rule 17's "support is alerted", D43 and D46 stay true and are not changed. PRD-001 stays approved with exactly these lines if you say yes. A no leaves DEC-057 carried in rule 17 alone, and S8-10 is redrafted.

Amber, decisions, D59 (new, after D58) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Status: held. Root decision: `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`.
```

After:

```text
Status: held. Root decision: `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`.

**PRD-001 D59 · When rule 11 closes a departure and no guide is named, Waypoint raises both of support's alerts: three working days before a balance on it falls due (D43) and seven days before it starts (D46); support's guidance covers what support does with each, not the alert.**
Why: "Support cannot see that a departure has no guide named unless Waypoint tells it, and a traveller should not pay a balance, or turn up, for a trip nobody leads." [E: Sam Rivera, 2026-12-22]
Who and when: Sam Rivera, 2026-12-22, in writing on STORY-024 OQ1 (`factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-5), recorded in grill session 8, G69, who and where, rule 17, D43, D46 and Dependencies. Rule 17's "support is alerted" stands; D59 says who alerts.
Turned down: support's own process raises them (gives up alerts support can act on, as support cannot see a departure with no guide named unless Waypoint tells it).
Status: held. Root decision: `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`.
```

Amber, dependencies, Support's guidance and alerts after a leaving (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- **Support's guidance and alerts after a leaving**: the alert before a balance date and seven days before a start, the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).
```

After:

```text
- **Support's guidance and alerts after a leaving**: what support does with each alert Waypoint raises before a balance date and seven days before a start (PRD-001 D59), the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).
```

Amber, related, grill record line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-056 in `decisions/`, each graded pass but DEC-055, amended in grill session 8 and waiting for its re-grade, DEC-010 superseded by DEC-014
```

After:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-057 in `decisions/`, each graded pass but DEC-055, amended in grill session 8 and waiting for its re-grade, and DEC-057, new in grill session 8 and waiting for its grade, DEC-010 superseded by DEC-014
```

Amber, frontmatter, `links` (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
DEC-055, DEC-056, RISK-001]
```

After:

```text
DEC-055, DEC-056, DEC-057, RISK-001]
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Dependencies, Decision D59 (new), Related and `links`: when rule 11 closes a departure and no guide is named, Waypoint raises both of support's alerts, three working days before a balance date and seven days before the start, and the Dependencies line says support's guidance covers what support does with each (D59); Related and `links` name DEC-057, waiting for its grade. The evidence share is recounted: 122 cited, 113 inferred and 11 assumed, 0.50. Grill session 8, G69, from STORY-024 OQ1, answered by Sam Rivera in RUN-2026-12-22-22 and drafted in RUN-2026-12-22-23, as an amend-approved-artifact, on Sam Rivera's yes.

```

Amber, frontmatter, `evidence` (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
evidence: 0.49
```

After:

```text
evidence: 0.50
```

#### S8-12. Amber: PRD-001: D48 holds the office message's words

From: G70, STORY-018 OQ2, your ruling R1-6.

The re-cut asked for a decision file for R1-6 so stories can cite your words from a source. D48 records that it is not a root decision ("one message on an event rule 11 already raises ... it changes no money, safety or personal data rule"), and the skill gives a file only to a root decision. So your words go into D48 instead, where STORY-018 can cite PRD-001 D48, with no file and no track record row. Rule 11 and row 8 already ask for the message and stay as they are. PRD-001 stays approved with exactly these lines if you say yes. If you would rather have a file, say so, and it is drafted in the next round.

Amber, decisions, D48, Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G49, who and where, rule 11, row 8 and D13. It adds one message to what D12 chose at G12, the office's list and the reminder after two working days, and leaves D12 and its root decision as they are.
```

After:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G49, who and where, rule 11, row 8 and D13. It adds one message to what D12 chose at G12, the office's list and the reminder after two working days, and leaves D12 and its root decision as they are. Its words, set at G70 in grill session 8 from STORY-018 OQ2, in Sam Rivera's words (`factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-6), with the guide's name and the lists filled in: "[Guide's name] has recorded that they have left your account. These departures are closed to new bookings until you name another guide: [departures]. Bookings on them: [bookings]. Your list shows them in deadline order." [E: Sam Rivera, 2026-12-22]
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Decision D48: the office's message when a guide records their own leaving gets its words, as Sam Rivera set them. The evidence share is recounted: 123 cited, 113 inferred and 11 assumed, 0.50, as it was. Grill session 8, G70, from STORY-018 OQ2, answered by Sam Rivera in RUN-2026-12-22-22 and drafted in RUN-2026-12-22-23, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S8-13. RISK-001: the header names D59

From: step 7: a PRD change re-reads the register.

S8-11 adds D59, so the header's range moves to D18 to D59. No control or risk says who raises support's alerts: R10 says support asks the office seven days before the start, which stays true. The baseline names sessions, not decisions, and stays.

Header, Subject (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 8 (PRD-001 D18 to D58). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

After:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 8 (PRD-001 D18 to D59). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Grill session 8 (RUN-2026-12-22-23), G69 and G70, on Sam Rivera's yes: the header names PRD-001 D18 to D59; no control changes, as no risk or control says who raises support's alerts after a leaving, and R10's line on the seven-day step stays true. Risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

#### S8-14. Session 8 records G69 and G70

From: step 6; your rulings R1-5 and R1-6 in RUN-2026-12-22-22.

Your two rulings are recorded in session 8, as G67 was, and not asked again: in the header's count, the questions table, Decisions reached, the calls made for you and Changes made. Every turn goes in the transcript word for word. Session 8 is not yet confirmed, so it is edited, not an earlier session.

Session 8 header (`prds/PRD-001-grill.md`):

Before:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the break MOD-001 raised in RUN-2026-12-22-21 (R17) · Answered by: Sam Rivera, in writing · Branches: 2 walked, none open · Gap lenses: rule 14, D30, D31, D33, D50, D51, D57 and D58 walked over two passes: the first raised G68, the second added nothing
```

After:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the break MOD-001 raised in RUN-2026-12-22-21 (R17) · Answered by: Sam Rivera, in writing · Branches: 4 walked, none open · Gap lenses: rule 14, D30, D31, D33, D50, D51, D57 and D58 walked over two passes: the first raised G68, the second added nothing
```

Session 8, Every turn line (`prds/PRD-001-grill.md`):

Before:

```text
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-23/grill-transcript.md`. G67 was put to Sam Rivera as MOD-001's R17 in `factory/runs/RUN-2026-12-22-21/sam-round-3.md`, question 6, and answered in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2, with DEC-002 criterion 4 word for word and the figure; it is recorded here, not asked again. G68 is put to Sam Rivera in `factory/runs/RUN-2026-12-22-23/sam-round-1.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-23/drafts.md`.
```

After:

```text
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-23/grill-transcript.md`. G67 was put to Sam Rivera as MOD-001's R17 in `factory/runs/RUN-2026-12-22-21/sam-round-3.md`, question 6, and answered in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2, with DEC-002 criterion 4 word for word and the figure; it is recorded here, not asked again. G68 is put to Sam Rivera in `factory/runs/RUN-2026-12-22-23/sam-round-1.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-23/drafts.md`. G69 and G70 were put to Sam Rivera by prd-to-stories as STORY-024 OQ1 and STORY-018 OQ2 in `factory/runs/RUN-2026-12-22-22/sam-round-1.md`, R1-5 and R1-6, and answered in `factory/runs/RUN-2026-12-22-22/sam-review.md`; they are recorded here, not asked again.
```

Questions, two new rows after G68 (`prds/PRD-001-grill.md`):

Before:

```text
| G68 | Words and measure · rule 14, D57 · lens walk | Rule 14's tester lines give a figure for each case D57 and D58 decide. Does its last tester line gain the case G67 counts, so a tester can check it? | A: yes, a clause after D57's tester line | A | taken | PRD-001 rule 14, the tester line on D57 |
```

After:

```text
| G68 | Words and measure · rule 14, D57 · lens walk | Rule 14's tester lines give a figure for each case D57 and D58 decide. Does its last tester line gain the case G67 counts, so a tester can check it? | A: yes, a clause after D57's tester line | A | taken | PRD-001 rule 14, the tester line on D57 |
| G69 | Who and where · rule 17, D43, D46, Dependencies · STORY-024 OQ1 | STORY-024 OQ1, your call by 2027-02-26: is support's alert built in Waypoint, or is it support's own process? | none: an owner call | A: Waypoint raises both alerts | decided | PRD-001 D59 |
| G70 | Words and measure · rule 11, row 8, D48 · STORY-018 OQ2 | STORY-018 OQ2, your call by 2027-02-26: the words of the office's message when a guide records their own leaving. | none: an owner call | the words, in D48 | decided | PRD-001 D48 |
```

Decisions reached, two new lines after G68's (`prds/PRD-001-grill.md`):

Before:

```text
- Words and measure, rule 14: its last tester line gains the case G67 counts: a tester who moves a departure back over the time before a read works, and deletes the time, finds the second count up by one at the first read that works (G68).
```

After:

```text
- Words and measure, rule 14: its last tester line gains the case G67 counts: a tester who moves a departure back over the time before a read works, and deletes the time, finds the second count up by one at the first read that works (G68).
- Who and where, rule 17, D43 and D46: when rule 11 closes a departure and no guide is named, Waypoint raises both of support's alerts, three working days before a balance date and seven days before the start, and support's guidance covers what support does with each (G69, PRD-001 D59; `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`).
- Words and measure, rule 11 and D48: the office's message when a guide records their own leaving takes Sam Rivera's words, set out in D48 (G70, PRD-001 D48).
```

Calls made for the owner, two new lines (`prds/PRD-001-grill.md`):

Before:

```text
- The story lines that hold D57's words, STORY-020 AC3, E5, E6 and its Edges line, and the rule 14 quote in STORY-019 and STORY-020, are left to prd-to-stories, with a new example for G67's case, and not drafted here. The re-cut in RUN-2026-12-22-22 moved them from STORY-019 AC4, E19 and E20.
```

After:

```text
- The story lines that hold D57's words, STORY-020 AC3, E5, E6 and its Edges line, and the rule 14 quote in STORY-019 and STORY-020, are left to prd-to-stories, with a new example for G67's case, and not drafted here. The re-cut in RUN-2026-12-22-22 moved them from STORY-019 AC4, E19 and E20.
- G69 is a root decision, as it sets who raises the alerts that hold a balance and warn of a departure with no guide, so it gets D59 and DEC-057; G70's words go into D48, not a file of their own, as D48 records that it is not a root decision. Sam Rivera's answers named neither place.
- The Dependencies line keeps its heading and says what support does with each alert Waypoint raises. Sam Rivera read no conflict and asked for no PRD change; the line's words list the alert as a dependency, which G69 makes Waypoint's, and the re-cut read the two as a conflict, so the fix was put to Sam Rivera as S8-11.
```

Changes made to the PRD, two new lines (`prds/PRD-001-grill.md`):

Before:

```text
- [x] S8-7 of `factory/runs/RUN-2026-12-22-23/drafts.md`, G68: rule 14's tester line, the change log and the evidence share. Applied on Sam Rivera's A and yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] S8-7 of `factory/runs/RUN-2026-12-22-23/drafts.md`, G68: rule 14's tester line, the change log and the evidence share. Applied on Sam Rivera's A and yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S8-11 of `factory/runs/RUN-2026-12-22-23/drafts-2.md`, G69: D59, the Dependencies line, Related, `links`, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S8-12 of `factory/runs/RUN-2026-12-22-23/drafts-2.md`, G70: D48's words, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

Frontmatter, `sources` (`prds/PRD-001-grill.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md]
```

Dropped as unchanged, their before equal to their after: S8-12, Frontmatter, `evidence`.

## Checks on the copy

One copy of the real tree, with S8-1 to S8-7 already applied there and this folder's files in, with S8-9 and then S8-10 to S8-14 applied in order:

- Workspace check: 4 problems, each a gate a grade clears. PRD-001 is approved and cites DEC-055 and DEC-057, and each reads graded none until its grade; the same gate shows on each decision as one PRD-001 builds on. The real tree raises the DEC-055 pair alone today.
- `--hedges` and `--movers` on PRD-001, DEC-057, DEC-055, the track record, MOD-001, RISK-001, the grill record and this folder's files: nothing.
- `--stale` on the same files lists 4 lines, each because PRD-001 now runs to D59. MOD-001's Baseline already reads as grill sessions 5 to 7 left it, and session 8's Not settled line leaves it to domain-model, so it is not drafted here. The other three are RISK-001's Subject inside the befores of S8-5 in `drafts.md` and S8-13 in this file, old text by design.
- `--unlabelled`: against the real tree, the artifacts gain 17 lines: 4 in DEC-057 (its Decision, Decided by, Status and Check date lines, as DEC-056 carries them), 4 in PRD-001 (D59's heading, Who and when and Turned down, and the Dependencies line, as their peers), 8 in session 8 of the grill record (two table rows, two decisions, two calls, two changes) and the new track record row.
- Shares, by the workspace check's count: PRD-001 122 cited, 113 inferred and 11 assumed, 0.50, from 0.49, after S8-11, and 123, 113 and 11, still 0.50, after S8-12, so S8-12's evidence edit drops as unchanged; DEC-057 7 cited and 5 inferred, 0.58.
- `check-set.mjs`: clean, as on the real tree.
- Quotes: Sam Rivera's words are copied by command from `factory/runs/RUN-2026-12-22-22/sam-review.md`, and the round's questions from `factory/runs/RUN-2026-12-22-22/sam-round-1.md`, each matched once there. Every quote DEC-057 makes of PRD-001 matches once in PRD-001 as S8-11 leaves it; the Dependencies line's old words are quoted from the re-cut's round.


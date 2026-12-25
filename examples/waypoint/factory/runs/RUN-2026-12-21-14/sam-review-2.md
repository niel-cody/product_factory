---
id: RUN-2026-12-21-14-review-2
type: run
title: Sam Rivera's answers to round 12, the RISK-001 track-record rows
status: draft
station: grill
owner: Sam Rivera
links: [RISK-001, PRD-001, STORY-018, RUN-2026-12-21-14-review, RUN-2026-12-21-14-round-12]
sources: [factory/runs/RUN-2026-12-21-14/sam-round-12.md, factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, factory/runs/RUN-2026-12-21-14/drafts.md, factory/runs/RUN-2026-12-21-14/lens-return-money.md, factory/runs/RUN-2026-12-21-14/lens-return-legal-and-risk.md, factory/runs/RUN-2026-12-21-14/lens-return-operations.md, factory/runs/RUN-2026-12-21-14/lens-return-safety.md, prds/RISK-001-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, stories/STORY-018-record-that-a-guide-has-left.md, context/glossary.md, record/track-record.md]
updated: 2026-12-21
graded: none
light: amber
---

# Sam Rivera's answers to round 12, the RISK-001 track-record rows

Two parts. First, my check of round 11 as applied. Second, my answers to the 14 track-record items in round 12. I read every before and after against `record/track-record.md` and RISK-001 as they stand today.

## Round 11 as applied

I compared every changed file with my own copy of the workspace, built from my answers in `sam-review.md`. They match word for word, apart from three items:

- R11-26, R11-27 and R11-62 are not yet in PRD-001: the Users roles line, D6's who and when, and their change-log lines. That fits the note that they go to grill session 4's run. I hold them to my answers there.
- No other file differs. `record/track-record.md` was untouched until this round.
- One gap to close in session 4. STORY-018 already reads "which may have an office manager who handles bookings (PRD-001: Users)", and so does the glossary. PRD-001's Users line still has the old wording until R11-26 lands. Apply R11-26 in session 4's first pass, so the story does not cite a line that says something else.

## Round 12: summary

- Yes: 10. No: 0. Change: 4 (R12-2, R12-3, R12-6, R12-8).
- The four note edits (R12-11 to R12-14): yes, each on its own. The output contract asks for them. Each adds a clause at the end of the note. The call, confidence, check date and outcome stay as called.
- Each row's outcome stays `open`. I do not mark the rows of 2026-12-20 `superseded` now. That is asked on their check dates.
- I ran all 14 items, with my changes, on a copy of the record, in the order the round sets (R12-10 down to R12-1, then R12-11 to R12-14). Each before matched once. Every row keeps eight columns.

## Round 12: each item

| Item | What it changes | Sam Rivera's answer |
|---|---|---|
| R12-1 | The register row: 37 risks, six high impact with no control, R2 Amber until Q11 | Yes. 37 rows; R20 to R25 are the only high-impact rows with no control; low (0.3) and 2027-06-11 are the register's own. |
| R12-2 | R1: the control I chose | Change. The draft says the link is shown "only as the site it points to". Rule 16 says to whom, and only once saved. Text below. |
| R12-3 | R2: the control I chose, not in place until Q11 | Change. The control is for outfitter accounts, as rule 15 says. A row's check date stays as called, so the note must not say the date "follows" Q11's. I also name the safety finding, S1. Text below. |
| R12-4 | R3: the control I chose | Yes. Matches D23 and the Waiting for a person line. |
| R12-5 | R20 | Yes. Matches R20, L1, low (0.3), 2027-02-26, GS4-4. |
| R12-6 | R21 | Change. RISK-001 says the booking "may" be shown to nobody, and only if the checkout completes. The draft drops both. It should also name the engineering read of today's checkout, which R21's confidence says settles the control. Text below. |
| R12-7 | R22 | Yes. Matches R22, S2, low (0.4), 2027-02-26, GS4-6. |
| R12-8 | R23 | Change. "If the records map awards at that level" has nothing for "that level" to point back to. It can be read the wrong way round, and this is a safety row. Text below. |
| R12-9 | R24 | Yes. Matches R24, M2, low (0.3), 2027-02-26, GS4-10. |
| R12-10 | R25 | Yes. Matches R25, S5, low (0.35), 2027-03-05, GS4-8. |
| R12-11 | Note of the 2026-12-20 register row | Yes, as drafted. |
| R12-12 | Note of the 2026-12-20 row for R1 | Yes, as drafted. |
| R12-13 | Note of the 2026-12-20 row for R2 | Yes, as drafted. |
| R12-14 | Note of the 2026-12-20 row for R3 | Yes, as drafted. |

## Replacement text

For each change, the before is as drafted: the row of RUN-2026-12-21-13. The after is that row, then the line below. It is still appended at the end, in the order the round sets.

### R12-2, R1

The new row:

```text
| 2026-12-21 | risk-register | RISK-001 R1 | High impact, control chosen by Sam Rivera on 2026-12-21 (PRD-001 rule 16, D19): the feed link is stored encrypted, shown to the guide, the office and support only as the site it points to once saved, never written to a log, and deleted with the feed; no longer queued Amber | low (0.35) | 2027-03-05 | open | RUN-2026-12-21-14; replaces the row of 2026-12-20 (RUN-2026-12-20-22), which called R1 high impact with no control; read with the engineering estimate (Q3) and the adviser's answer (Q2) |
```

### R12-3, R2

The new row:

```text
| 2026-12-21 | risk-register | RISK-001 R2 | High impact, control chosen by Sam Rivera on 2026-12-21 (PRD-001 rule 15, D18): on an outfitter account, a guide whose qualification does not cover the trip's activity cannot be named; not in place until Q11 shows the sign-up records hold which activities each qualification covers, so still queued Amber for Sam Rivera until Q11 | low (0.4) | 2027-05-12 | open | RUN-2026-12-21-14; replaces the row of 2026-12-20 (RUN-2026-12-20-22), which called R2 high impact with no control at medium (0.5); the safety lens's finding that Q11 does not gate the pilot (S1) merged in, so the likelihood rose to medium and the confidence fell to 0.4; read with Q11's answer; if grill session 4 brings Q11 forward (GS4-3), a new row records the earlier date |
```

### R12-6, R21

The new row:

```text
| 2026-12-21 | risk-register | RISK-001 R21 | High impact, no control: a checkout under way when an edit closes its departure on a busy time already held is left to today's behaviour, which no file sets down; if it completes, a deposit is taken for a time the guide has sold elsewhere, and the booking may be shown to nobody and counted nowhere; queued Amber for Sam Rivera | low (0.4) | 2027-02-26 | open | RUN-2026-12-21-14, from the money, legal and risk, and operations lens returns, M1, L2, O6; read with the engineering read of today's checkout, beside Q12; the control proposed rests on grill session 4 (GS4-1) |
```

### R12-8, R23

The new row:

```text
| 2026-12-21 | risk-register | RISK-001 R23 | High impact, no control: rule 15 matches an award to the trip's activity, but awards are narrower than an activity's name, so if the records map awards only to an activity's name, a single-pitch guide can pass on a multi-pitch trip; queued Amber for Sam Rivera | low (0.4) | 2027-05-12 | open | RUN-2026-12-21-14, from the safety lens return, S3; read with the sign-up records (Q11); the control proposed rests on grill session 4 (GS4-7) |
```

## What I have not answered

- Whether the rows of 2026-12-20 are `superseded`. That is asked on their check dates, as the output contract sets.
- The grade. These rows should go in before RISK-001 is graded again, as I said in round 11. The grader should see the record as it will stand.

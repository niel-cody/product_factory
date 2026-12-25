---
id: DEC-066
type: decision
title: Release 1 goes to the 50 invited guides on Amber
status: draft
station: verify
owner: Sam Rivera
links: [REL-001-verdict, PRD-002, DEC-009]
sources: [tests/REL-001-verdict.md, factory/runs/RUN-2027-05-11-3/sam-answers.md, factory/runs/RUN-2027-05-11-2/sam-answers.md, decisions/DEC-009-pilot-starts-by-12-may.md]
evidence: 0.88
updated: 2027-05-11
graded: none
light: amber
---

# Release 1 goes to the 50 invited guides on Amber

## Decision

Build bc87c32 goes to the 50 invited solo guides on 12 May 2027, and to nobody else. It replaces the yes given to d658402 on a Green verdict that did not hold.

Decided by Sam Rivera, 2027-05-11, after reading the verdict and what shipping leaves.

Status: held · confidence high (0.8) · check date 2027-06-10

## Context

- The verdict is Amber: 111 of 112 rows pass and one is blocked. [E: tests/REL-001-verdict.md]
- The blocked part needs a checkout nobody paid, which the practice copy keeps. The real one drops it, seat and record, by Ellis Marr's own try. [E: factory/runs/RUN-2027-05-11-3/sam-answers.md]
- The yes to d658402 was withdrawn the same day, when a grade found that STORY-029 S20 failed. [E: factory/runs/RUN-2027-05-11-2/sam-answers.md]
- The pilot starts by 12 May at the latest. [E: decisions/DEC-009-pilot-starts-by-12-may.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A. Release bc87c32 on Amber | Guides start on 12 May | One part of one row is taken on Ellis Marr's word [I] |
| B. Wait for a Green | Teach the practice checkout to drop unpaid ones, then retest | The 12 May start [E: decisions/DEC-009-pilot-starts-by-12-may.md] |

## The choice

Option A: "Yes, on Amber. Release bc87c32 to the 50 invited guides on 12 May. Nobody else." [E: factory/runs/RUN-2027-05-11-3/sam-answers.md]

## Output contract

| Part | Value |
|---|---|
| Baseline | No guide has calendar sync yet. |
| Trade-off | The swap in F27, the rare case in F35 and an unhelpful message when one entry is at fault all ship. [E: tests/REL-001-verdict.md] |
| Confidence | High (0.8), the verdict's own. A look at the real checkout's stored data would raise it. |
| Check date | 2027-06-10: has a pilot guide or support met a fault that a row passed? |

## Change log

- 2027-05-11: written in RUN-2027-05-11-3. Graded none until it goes to a grader.

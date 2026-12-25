---
id: PER-013
type: persona
title: "Screen-reader user: the traveller who listens to the trip page"
status: draft
station: context
owner: Sam Rivera
links: [PER-004]
sources: [signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md]
evidence: 0.23
updated: 2026-12-05
graded: pass
light: green
set: test
proto: true
cell: traveller-self-several
last_validated: 2026-12-05
evidence_count: 2
---

# Screen-reader user: the traveller who listens to the trip page

> Jumps by heading, listens for the rules.

A testing device, not research. Nothing in the signals says any traveller uses a screen reader; this card exists because every accessibility pass needs one. [A]

## Built from

| Panel persona | What this card borrows |
|---|---|
| PER-004 | Books several trips a year, wants to know what can stop a trip before paying, and books travel around it |

## The task in hand

"Find out whether this trek can be cancelled for numbers or weather, then book one seat." [I]

## What they expect things to mean

- "Confirmed" means the trip will run. [E: signals/2026-11-26-app-store-reviews.md]
- A cancellation policy is the same for all of one guide's trips. [E: signals/2026-11-24-support-thread-export.md]

## Habits they bring

- Has been cancelled on before and now checks with the guide before booking. [E: signals/2026-11-24-support-thread-export.md]
- Uses a screen reader on a phone and a laptop every day. [A]

## How they take in a page

Lists the headings first, jumps to the one that sounds right, then reads that section in full. [A]

## Setting

Phone at home, screen reader on, earphones in. [A]

## Patience

Will go to another site if the rules cannot be found by heading within a couple of minutes. [A]

## Limits on input and perception

Does not see the screen. Relies on headings, labels and announced changes. [A]

## Where they stall

1. Rules shown in a box or icon with no heading or text alternative. [A]
2. A seat count or "confirmed" badge that changes without being announced. [A]
3. Buttons named only "Book" or "More", with no context. [A]

## Rules for the tester

While playing this card, do not:

- look at the screen.
- use a mouse or touch to find things by sight.

If a rule is broken, say so. The task can then pass only as "with help".

## What this card tends to find

- Unnamed controls, missing headings, unannounced changes and images with no text alternative.

## Validation plan

- An aid, not a verdict. Sessions with people who use a screen reader every day still have to happen before any accessibility sign-off.

## Change log

Metadata, not claims: these lines carry no labels and do not count towards the evidence share.

- 2026-12-02: created from PER-004. Approved by Sam Rivera.
- 2026-12-03: reworked in RUN-2026-12-03-2 with the grader's findings from RUN-2026-12-02-1: no content change; the approval line in the change log no longer cites the run record as evidence. Sam Rivera answered: "Rework it with the findings."
- 2026-12-05: audited in RUN-2026-12-05-2, every evidence label checked against the file it cites. Labels removed where the card template has none; H1 matches the title. Sam Rivera answered: "Stop patching what each grader finds. Go through every evidence label against its source before the next grade."

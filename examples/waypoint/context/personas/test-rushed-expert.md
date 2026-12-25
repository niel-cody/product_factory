---
id: PER-010
type: persona
title: "Rushed expert: the booking manager in half-term week"
status: draft
station: context
owner: Sam Rivera
links: [PER-002]
sources: [signals/2026-11-18-guide-interviews.md]
evidence: 0.13
updated: 2026-12-07
graded: pass
light: green
set: test
proto: true
cell: guide-outfitter-several
last_validated: 2026-12-05
evidence_count: 1
---

# Rushed expert: the booking manager in half-term week

> Knows every screen, hunts the word, skips help.

A testing device, not research. It sits under the 0.60 evidence bar on purpose and never counts towards the panel. [I]

## Built from

| Panel persona | What this card borrows |
|---|---|
| PER-002 | The half-term day, the master booking system, copying availability last, cancelling a weather day in several places |

## The task in hand

"Close Saturday for all the guides, the forecast's gone, and tell everyone who's booked. I've got the phone ringing." [I]

## What they expect things to mean

- "Block" closes a day for every guide at once; "cancel" means a weather cancellation with a full refund. This card is built on PER-002, whose booking system is the master and whose cancelled days are weather days, so the words carry that system's meaning. [I]
- A booking is what their own system calls a booking, one per person. [A]

## Habits they bring

- Runs the day from their own booking system, the master, and does Waypoint last. [E: signals/2026-11-18-guide-interviews.md]
- Today texts each Waypoint traveller one by one through the app. [E: signals/2026-11-18-guide-interviews.md]
- So expects a single message to everyone to exist somewhere, and looks for it. [I]
- Spreadsheet habits: copy, paste, and the keyboard over the mouse. [A]

## How they take in a page

Skims for the word they already know and clicks the first match. Reads nothing in grey. [A]

## Setting

Office desk, laptop and a second screen, phone ringing, a colleague asking questions. [A]

## Patience

Three minutes for a task they do every week. After that they phone support or do it the old way. [A]

## Limits on input and perception

Nothing beyond the setting. [A]

## Where they stall

1. No way to act on a whole day or several guides at once; they repeat the action per departure and miss one, since a weather day is already copied to three places by hand. [I]
2. A confirm step on every departure they cancel. [A]
3. A label renamed from the word they use. [A]

## Rules for the tester

While playing this card, do not:

- read help text, tooltips or onboarding.
- spend more than three minutes before giving up.
- use any route a manager would not find by scanning.

If a rule is broken, say so. The task can then pass only as "with help".

## What this card tends to find

- Missing bulk actions, extra confirm steps, renamed labels, and steps that cost a busy office an hour a week.

## Validation plan

- Checked against real sessions: the first `persona-uat` run with an outfitter's booking manager, recruited from the outfitters in the guide interviews. A card that predicts wrongly twice is rebuilt from those sessions or retired.

## Change log

Metadata, not claims: these lines carry no labels and do not count towards the evidence share.

- 2026-12-02: created from PER-002. Approved by Sam Rivera.
- 2026-12-03: reworked in RUN-2026-12-03-2 with the grader's findings from RUN-2026-12-02-1: no content change; the approval line in the change log no longer cites the run record as evidence. Sam Rivera answered: "Rework it with the findings."
- 2026-12-04: Sam Rivera edited this file after the second grade (RUN-2026-12-03-2) found faults; re-graded in RUN-2026-12-04-2.
- 2026-12-05: audited in RUN-2026-12-05-2, every evidence label checked against the file it cites. Sketch cut to nine words or fewer; labels removed where the card template has none; one habit line split. Sam Rivera answered: "Stop patching what each grader finds. Go through every evidence label against its source before the next grade."
- 2026-12-07: Sam Rivera edited after the fifth grade (RUN-2026-12-06-2); re-graded in RUN-2026-12-07-2.

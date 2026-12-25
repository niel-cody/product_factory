---
id: IDEA-001
type: idea
title: "Private reminders so patients keep them switched on"
status: draft
station: signal
owner: Leila Okoro
links: [RES-001, DEC-001, PRD-001]
sources: [signals/2027-02-02-front-desk-interviews.md, signals/2027-02-04-support-thread.md, signals/2027-02-01-appointments-by-reminder.csv]
evidence: 0.75
updated: 2027-02-16
graded: pass
light: green
---

# Private reminders so patients keep them switched on

## Problem

Patients who share a phone, or whose phone others can see, turn reminders off to keep a visit private. Then they miss more visits. [I] The figures below show the two together.

- Today's text shows the visit type, the clinician and the clinic. [E: signals/2027-02-02-front-desk-interviews.md]
- 34 people stopped reminders in six months. 19 of them said someone else sees their phone. [E: signals/2027-02-04-support-thread.md]
- With reminders off, 20.0% of due appointments were missed (64 of 320). With them on, 7.0% (73 of 1,040). [E: signals/2027-02-01-appointments-by-reminder.csv]
- "I had not told them yet. The text told them." (Patient 1) [E: signals/2027-02-02-front-desk-interviews.md]

The gap may have other causes too: the export counts appointments and cannot say why one was missed. [I]

## Who it affects

- Patients whose phone is not private (PER-001). Three of the four interviewed. [E: signals/2027-02-02-front-desk-interviews.md]
- The receptionist (PER-002, a proto-persona), who can only offer on or off. [E: signals/2027-02-02-front-desk-interviews.md]

## Hypothesis

If a reminder gives away nothing but a day and a time, more patients keep it on and fewer visits are missed. [A]

## Success metric

- Missed share of all due appointments. Baseline 10.1%, 137 of 1,360 in eight weeks between 30 November and 31 January. The export has no row for the week of 28 December. [E: signals/2027-02-01-appointments-by-reminder.csv]
- Share of due appointments with reminders off. Baseline 23.5%, 320 of 1,360. [E: signals/2027-02-01-appointments-by-reminder.csv]

## Evidence

| Date | Source | Quote or figure | Idea strength after |
|---|---|---|---|
| 2027-02-01 | signals/2027-02-01-appointments-by-reminder.csv | 20.0% missed with reminders off, 7.0% with them on [E: signals/2027-02-01-appointments-by-reminder.csv] | 1 |
| 2027-02-02 | signals/2027-02-02-front-desk-interviews.md | "My mum reads whatever comes up." [E: signals/2027-02-02-front-desk-interviews.md] | 3 |
| 2027-02-04 | signals/2027-02-04-support-thread.md | 19 of 34 stopped because someone else sees their phone [E: signals/2027-02-04-support-thread.md] | 4 |

Against it: Patient 4 would think a bare text "was a scam". [E: signals/2027-02-02-front-desk-interviews.md]

Research brief [RES-001](../research/RES-001-why-reminders-get-turned-off.md), 9 February 2027: supports the hypothesis, medium confidence.

## Related ideas

None. This is the first idea in the workspace.

## Open questions

- How many of those who stopped would come back?
- Does a bare text get ignored?

## The call

- **Baseline:** no idea before this one; three sources, strength 4.
- **Trade-off:** offering freed slots on the day, the other theme in the signals, is held.
- **Confidence:** medium (0.6). Interviews, a tally and an export agree, but all come from one clinic. [I]
- **Check date:** 2027-03-10. Was it merged, or retired as noise?

## Change log

- 2027-02-08: first version, from three signals.
- 2027-02-09: linked RES-001.
- 2027-02-10: linked DEC-001 and added the verdict.
- 2027-02-11: linked PRD-001.
- 2027-02-16: named the eight weeks in the baseline, after the grade.

## Verdict

Go, confidence medium (0.5), 2027-02-10. Decision: [DEC-001](../decisions/DEC-001-private-reminders-verdict.md).
Turns to Not yet if the appointment export shows more than 9.5% of due appointments missed, over the first eight weeks, by 2027-06-14.
Signed by Leila Okoro on 10 February 2027.

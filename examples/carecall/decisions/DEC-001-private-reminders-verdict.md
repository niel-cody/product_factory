---
id: DEC-001
type: verdict
title: "Private reminders verdict"
status: in-review
station: verdict
owner: Leila Okoro
links: [IDEA-001, RES-001]
sources: [signals/2027-02-01-appointments-by-reminder.csv, signals/2027-02-04-support-thread.md, signals/2027-02-02-front-desk-interviews.md, context/strategy.md]
evidence: 0.50
updated: 2027-02-16
graded: pass
light: green
---

# Private reminders verdict

## Recommendation

Go, confidence medium (0.5): send every reminder in private words, shown to the patient at the desk first.
Proto-personas in this council: PER-002, the receptionist who chases the gaps.
Privacy is the reason 19 of the 34 people who stopped reminders gave. [E: signals/2027-02-04-support-thread.md]
Today the desk can only offer on or off. [E: signals/2027-02-02-front-desk-interviews.md]
The sharpest risk: the person holding the phone can answer for the patient. [I] Patient 1 shares one phone.

## The decision

Should we take IDEA-001 to a PRD now? Leila Okoro decides.

- **A.** Keep today's words, on or off.
- **B.** Private words for everyone, shown at the desk before a yes.
- **C.** Let each patient pick from several wordings.

## Success criteria

Written before round 1 on 2027-02-10. Confidence bar for Go: 0.5.

1. At least two independent sources show the problem.
2. We know who has it, and proto-personas are marked.
3. The metric has a baseline.
4. No hard floor is broken.
5. It serves a bet in the strategy.

## Who sat

| Member | Kind | File | Mark | Why seated |
|---|---|---|---|---|
| PER-001 | persona | [file](../context/personas/patient-whose-phone-is-not-private.md) | | Gets the text |
| PER-002 | persona | [file](../context/personas/receptionist-who-chases-the-gaps.md) | proto-persona | Asks the question |
| Legal and risk | seat | `councils/seats/legal-and-risk.md` | | Health data |
| Security and privacy | seat | `councils/seats/security-and-privacy.md` | | Who sees what |
| Operations | seat | `councils/seats/operations.md` | | Visits missed, and the desk |

**Left out:** money, sales and engineering seats, because no price changes and the build is small. [I] Test persona PER-003, because test personas do not sit on decisions.
**Not in the room:** a clinician, a buyer, a carer, and a patient whose phone is private. The lead doctor reads the PRD instead.

## Findings

### PER-001, the patient whose phone is not private (persona)

Pass, backs B. A day and a time is all they need, and they do not want to explain why at the desk. (council transcript)

### PER-002, the receptionist who chases the gaps (proto-persona)

Pass with changes, backs B. At last something to offer, if it is one question and no more. (council transcript)

### Legal and risk (seat)

Pass with changes, backs B. Nobody has asked a lawyer about the words, or about texting at all. Do that before launch. (council transcript)

### Security and privacy (seat)

Pass with changes, backs B. A choice of wordings puts a health fact back on the screen. A reply must confirm nothing. (council transcript)

### Operations (seat)

Pass with changes, first backed C. Someone who trusts the full text may ignore a bare one and miss care. (council transcript)

## Clashes

| # | Clash | Side A | Side B | Real or cosmetic | Ended in round | Outcome | Change |
|---|---|---|---|---|---|---|---|
| 1 | One private wording, or a choice | Security and privacy: any richer wording leaks (council transcript) | Operations: a bare text may be ignored (council transcript) | real | 2 | changed option: B, with the exact words and number shown at the desk | DEC-001-C1 |
| 2 | Should STOP work at once, whoever sends it? | Security and privacy: yes, and with no question back (council transcript) | PER-001: they would want to know (council transcript) | real | 2 | accepted trade-off: STOP works at once, and the desk asks in person later | DEC-001-C2 |

## Evidence

Directions are set against option B.

| # | Item | Source | For or against | Weight |
|---|---|---|---|---|
| 1 | 20.0% missed with reminders off, 7.0% with them on | signals/2027-02-01-appointments-by-reminder.csv | for | 3: one measured number |
| 2 | 19 of 34 who stopped said someone else sees their phone | signals/2027-02-04-support-thread.md | for | 3: the reached part of a count |
| 3 | Patient 1 would have reminders back with only a day and a time | signals/2027-02-02-front-desk-interviews.md | for | 1: one voice |
| 4 | 15 of the 34 gave another reason, or none | signals/2027-02-04-support-thread.md | against | 3: the rest of the same count |
| 5 | Patient 4 would take a bare text from an unknown number for a scam | signals/2027-02-02-front-desk-interviews.md | against | 1: one voice |

For 7, against 4.

**Gaps:** nobody knows how many would come back, or whether the missed visits follow from the lack of a reminder. [I] The export only counts.

## Scores

| Dimension | Score | Reason | Evidence |
|---|---|---|---|
| Desirability | 3 | People act on it by stopping reminders, but at one clinic [I] | 1, 2, 3 |
| Feasibility | 4 | Jun Park, engineer, answered: "The words sit in one template. Changing them is a day." [E: Jun Park, 2027-02-10] On the whole release, Jun Park answered: "Ten days for all of it: words, number, replies, calls, desk screen and count." [E: Jun Park, 2027-02-16] | |
| Viability | 3 | Costs little. It rests on the lawyer finding no bar [A] | |
| Strategic fit | 5 | It is the first bet in the strategy, [E: context/strategy.md] | |

## Related ideas

None: IDEA-001 is the only idea.

## Output contract

| Part | Value |
|---|---|
| Baseline | 10.1% of due appointments missed, 137 of 1,360 [E: signals/2027-02-01-appointments-by-reminder.csv] |
| Trade-off | Offering freed slots on the day waits. Patients who like the fuller text lose it [I] |
| Confidence | Medium (0.5), at the bar. Half or more of the people who stopped saying yes at the desk would raise it; a bar from the lawyer would lower it |
| Check date | 2027-06-14: the missed share over the first eight weeks |

## What would change the verdict

**Kill line.** Turns to Not yet if the appointment export shows more than 9.5% of due appointments missed, over the first eight weeks, by 2027-06-14.

## Changes required

| Id | Change | Where (artifact and section) | Needed before | Owner |
|---|---|---|---|---|
| DEC-001-C1 | Show the exact words and the sending number before asking for a yes | PRD-001, Rules | next station | Leila Okoro |
| DEC-001-C2 | STOP works at once; answers confirm nothing; the desk asks in person only | PRD-001, Rules | next station | Leila Okoro |
| DEC-001-C3 | A lawyer reads the words, the yes and the rules on texting | PRD-001, Open questions | launch | Tom Brandt |
| DEC-001-C4 | Add a safety measure, read by the lead doctor | PRD-001, Goals | next station | Leila Okoro |

## Done check

| Criterion | Met | Evidence |
|---|---|---|
| 1. Problem is real | met | Rows 1 and 2 |
| 2. We know who | met | PER-001, and PER-002 marked proto |
| 3. Baseline | met | Row 1's file |
| 4. No floor broken | met | B removes the visit type, clinician and clinic. C3 holds launch until the lawyer has read it |
| 5. Fits a bet | met | Bet 1 |

## Open questions and escalation

What the rules on texting patients ask: Tom Brandt, with the clinic's lawyer (C3).

## Sign-off

```
Owner: Leila Okoro
Decision status: held
Signed: Leila Okoro, 2027-02-10
Overrule:
```

## Rounds

Every answer is in `factory/runs/RUN-2027-02-08-1/run-record.md`, under Council. One writer wrote the seats one after another. This council was not independent.

### Round 1

- PER-001: pass, B. It says only what they need. (council transcript)
- PER-002: pass with changes, B. One question at most. (council transcript)
- Legal and risk: pass with changes, B. Ask a lawyer first. (council transcript)
- Security and privacy: pass with changes, B. Replies confirm nothing. (council transcript)
- Operations: pass with changes, C. A bare text may be ignored. (council transcript)

### Round 2

- Security and privacy: held, because a richer wording is the harm itself. (council transcript)
- Operations: shifted to B, if patients see the words first. (council transcript)
- PER-001: conceded on STOP, if the desk asks in person. (council transcript)

## Change log

- 2027-02-16: Feasibility now rests on Jun Park's figure for the whole release, after the grade. The score and the call stay. Leila Okoro said yes to the change.
- 2027-02-10: first version, signed the same day.

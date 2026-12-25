---
id: RISK-002
type: risk
title: Calendar sync for solo guides risk register
status: draft
station: prd
owner: Sam Rivera
links: [PRD-002, DEC-007]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-007-checkout-under-way-completes.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-03-04-engineering-estimate.md, signals/2027-03-17-data-protection-adviser-second-note.md, signals/2026-11-18-guide-interviews.md]
evidence: 0.57
updated: 2027-03-24
graded: pass
light: green
---

# Calendar sync for solo guides risk register

- **Baseline:** PRD-002, release 1, draft, updated 2027-03-24. Nothing is built, so every control is planned. Today guides block dates by hand. [E: signals/2026-11-18-guide-interviews.md]
- **Overall:** 12 risks, none of them high impact with no control.
- **Confidence:** low to medium (0.4), because R1 is reasoned, not measured. The prototype sessions and the pilot's first two weeks would change it.
- **Check date:** 2027-06-30, PRD-002's check date, as no release date is set.
- **Lenses:** money, security and privacy, legal and risk, and operations. One doer ran them in turn, so they are not independent views. Nothing to say: safety, because no flow here changes who leads a trip or decides that it runs.

## Register

| R | What could happen | Likelihood | Impact | Control | Owner | Date or trigger | Source |
|---|---|---|---|---|---|---|---|
| R1 | A guide writes a Waypoint booking into their own calendar, and the read closes that same departure with seats still to sell | High | High | Planned: the guide marks the busy time as their Waypoint booking and the next read reopens the departure (rule 24) | Sam Rivera | Week two of the pilot | [I] |
| R2 | A traveller pays after the departure closed, for a held seat or a checkout under way, and Waypoint takes money for a time already sold elsewhere | Medium | High | Planned: the guide sees the clash and is messaged after the read, unless that departure is already listed; the traveller is asked to check with the guide before booking travel (rules 14, 25 and 30) | Sam Rivera | Week six of the pilot | [E: decisions/DEC-007-checkout-under-way-completes.md] [E: signals/2027-03-04-engineering-estimate.md] |
| R7 | Waypoint keeps something the connect screen does not name, such as the guide's mark or the time a departure closed | Medium | High | Planned: the connect screen names the link, busy times, tentative times, the mark, the closing times and the counts (rule 4), and the adviser has allowed each | Sam Rivera | Before the pilot | [E: signals/2027-03-17-data-protection-adviser-second-note.md] |
| R3 | A connected guide adds a second guide, and an office can then see the first guide's personal busy times, which the adviser has not cleared | Low | High | Planned: the calendars are removed before the second guide joins (rule 27) | Sam Rivera | Before the pilot | [E: signals/2027-02-25-data-protection-adviser-note.md] |
| R5 | A calendar's link leaks from Waypoint, and whoever finds it reads the names of the guide's private clients | Low | High | Planned: the link is secret, never shown again and never logged (rule 6) | Engineering lead | Before the pilot | [E: signals/2027-03-04-engineering-estimate.md] |
| R6 | The read stores an event's title or guests along with its busy time | Low | High | Planned: only the start, the end, the tentative mark and the guide's own mark are kept (rule 5) | Engineering lead | Before the pilot | [I] |
| R8 | A guide's calendar publishes hours late, so a seat sells on a taken time while Waypoint shows a read from minutes ago | High | Medium | Planned: a line beside the last read says some calendars take a few hours to show changes, and guides are told to close the date by hand too after a phone booking (rules 18 and 21) | Sam Rivera | Week two of the pilot | [E: signals/2027-03-04-engineering-estimate.md] |
| R9 | A guide does not see a clash until days later, so the traveller is cancelled on late | Medium | Medium | Planned: one message after each read that finds a new clash, once a departure; the guide calendar shows the rest (rule 25) | Sam Rivera | Week two of the pilot | [I] |
| R10 | A guide removes a calendar, and every departure it closed goes back on sale, times still taken included | Medium | Medium | Planned: the guide sees every departure that will reopen before removing it (rule 26) | Sam Rivera | Week six of the pilot | [I] |
| R11 | A calendar stops being read, and new sales made elsewhere close nothing for up to a day before the guide is told | Medium | Medium | Planned: the last read is always shown, and a message goes out after 24 hours; the guide calendar says so at once, and held busy times go on closing departures (rules 18, 19 and 28) | Engineering lead | Week two of the pilot | [E: signals/2027-03-04-engineering-estimate.md] |
| R12 | An all-day or tentative entry that is not a real commitment closes a departure, and the guide loses bookings | Medium | Medium | Planned: departure days open is a guardrail, and the pilot counts closures (rule 23) | Sam Rivera | Week six of the pilot | [I] |
| R13 | A traveller asks the guide whether the trip is still on, gets no answer, and cancels or books flights anyway | Medium | Medium | Planned: support counts these questions in its pilot record (PRD-002, Dependencies) | Sam Rivera | Week two of the pilot | [I] |

## Change log

- 2027-03-24: R4 merged into R2, which shares its control; R13 added for rule 30. RUN-2027-03-24-1.
- 2027-03-22: controls for R2, R4, R8 and R11 from the design review. No risk added. RUN-2027-03-22-1.
- 2027-03-18: R1 and R7 no longer wait for the adviser; R3 moves below R7, by likelihood. RUN-2027-03-18-1.
- 2027-03-10: controls for R1, R2, R3, R8, R9 and R10 from PRD-002's grill session 1; R4, R6 and R7 reworded to match its rules. No risk added.
- 2027-03-08: first version, on PRD-002's first draft.

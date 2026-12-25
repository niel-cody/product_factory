---
id: MET-001
type: metric
title: "Calendar sync pilot: six-week review"
status: draft
station: measure
owner: Sam Rivera
links: [PRD-002, REL-001-epic, DEC-007, DEC-008, DEC-009, DEC-058, DEC-060, DEC-062, DEC-063, REV-005]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, signals/2027-02-26-pilot-guides-booking-data.csv, record/metrics/pilot-weeks-by-guide-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-weeks-by-guide-2027-05-12-to-2027-06-22.note.md, record/metrics/pilot-double-bookings-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-double-bookings-2027-05-12-to-2027-06-22.note.md, record/metrics/pilot-calendars-by-guide-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-calendars-by-guide-2027-05-12-to-2027-06-22.note.md, record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.note.md, signals/2027-06-30-late-payer-totals.md, record/metrics/other-solo-guides-2027-05-12-to-2027-06-22.csv, record/metrics/other-solo-guides-2027-05-12-to-2027-06-22.note.md]
evidence: 0.65
updated: 2027-07-01
graded: pass
light: green
---

# Calendar sync pilot: six-week review

**Hit, by one double-booking.** 15 on 912 bookings, 1.64 per 100, against a target of 1.75 or lower. A 16th would have missed.

Window: 2027-05-12 to 2027-06-22. Compared with: 2026-11-30 to 2027-02-21. Set carried from: first review.

## Scorecard

| Metric | Kind | Baseline | Target | Result | Verdict |
|---|---|---|---|---|---|
| Double-bookings per 100 bookings, all 50 pilot guides | headline | 3.5 (43 of 1,240) | 1.75 or lower over six weeks | 1.64 (15 of 912) [E: record/metrics/pilot-double-bookings-2027-05-12-to-2027-06-22.csv] | hit |
| The same, from calendars a read reaches | diagnostic | 2.3 (29 of 1,240) | 0.6 or lower | 0.66 (6 of 912) [E: record/metrics/pilot-double-bookings-2027-05-12-to-2027-06-22.csv] | missed |
| Departure days open | guardrail | 2,150 in 12 weeks | 968 or more in six weeks: a fall of more than one in ten means harm (D26) | 1,004 [E: record/metrics/pilot-weeks-by-guide-2027-05-12-to-2027-06-22.csv] | hit |
| Pilot guides still connected, read in the last 24 hours | guardrail | none | 40 or more of 50 | 44 of 50 [E: record/metrics/pilot-calendars-by-guide-2027-05-12-to-2027-06-22.csv] | hit |
| Pilot start | kill signal | none | Pilot cannot start by 12 May 2027 (DEC-009) | Data starts 2027-05-12 [E: record/metrics/pilot-weeks-by-guide-2027-05-12-to-2027-06-22.csv] | not tripped |
| Guides still connected | kill signal | none | Fewer than 40 of 50 | 44 of 50 [E: record/metrics/pilot-calendars-by-guide-2027-05-12-to-2027-06-22.csv] | not tripped |
| Double-bookings per 100 bookings | kill signal | 3.5 (43 of 1,240) | Above 1.75 per 100, read by 2027-06-30 | 1.64 (15 of 912) [E: record/metrics/pilot-double-bookings-2027-05-12-to-2027-06-22.csv] | not tripped |
| Closes only on tentative times that never became firm (DEC-008) | decision trigger | none | Above one in ten, rule 10 is looked at again | 15.3% (61 of 398) [E: record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv] | tripped |

## Reading

The rate fell by just over half while sync was on. [I] Double-bookings a read can reach fell from 2.3 to 0.66 per 100, and the rest only from 1.1 (14 of 1,240) to 0.99 (9 of 912), which is what sync should do. [I] Other solo guides ran at 3.46 (159 of 4,599) in the same weeks. [E: record/metrics/other-solo-guides-2027-05-12-to-2027-06-22.csv] We have no earlier figure for them, and they were not matched, so this does not prove sync caused the fall. [I] Season could explain part: the baseline is winter. [I] Next: keep sync on for these 50 guides and count six more weeks before widening it. [I]

## Calls that were due

| Row | Called | What happened | Right? | Drafted outcome |
|---|---|---|---|---|
| PRD-002 | 1.75 or lower | 1.64 | Right, by one case | held |
| DEC-058 | Solo guides first | Headline hit | Right so far | held |
| DEC-009 | Start by 12 May | Started 12 May | Right | held |
| DEC-008 | Tentative times close | 15.3%, over one in ten | Wrong | missed |
| DEC-063 | Late payers are told | 11 paid after a close; the guide cancelled two [E: signals/2027-06-30-late-payer-totals.md] | Right | held |
| DEC-007, DEC-060 | Late payers can pay | The same 11 | Right | held |
| REV-005, 1 and 2 | Wait for this pilot | One case | Too early | held; Sam Rivera answers by 2027-08-10 |

## Data notes

- Test account G99 is left out: 12 bookings, 42 open days. [E: record/metrics/pilot-weeks-by-guide-2027-05-12-to-2027-06-22.csv]
- The export ran two days after the window, so one late ticket could turn it. [I]
- Other changes meanwhile were not checked. [I]
- We kept guides' close counts to 1 July, a day too long. [E: record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.note.md]
- Second count, by guide: 15 and 912 again (`numbers.md`). [E: record/metrics/pilot-double-bookings-2027-05-12-to-2027-06-22.csv]

## Output contract

| Baseline | Trade-off | Confidence | Check date |
|---|---|---|---|
| 3.5 per 100 (43 of 1,240), 12 weeks to 21 February [E: signals/2027-02-26-pilot-guides-booking-data.csv] | Other solo guides wait about six more weeks, in summer [I] | Low (0.4): one case turns it. Six more good weeks would raise it; a late ticket would lower it [I] | 2027-08-10: the same exports, less closes, 23 June to 3 August |

## What the owner decided

- **Carry on.** "Yes. We hit it by one booking. I am not opening it to everyone on one booking. Six more weeks, same guides, same line." [E: Sam Rivera, 2027-06-30]
- **Late payers.** "The message stays. DEC-063 held." [E: Sam Rivera, 2027-06-30]
- **Tentative times.** "No, reverse it." [E: Sam Rivera, 2027-07-01] See DEC-065.

## Change log

- 2027-07-01: the owner's answers, and four fixes from the grade. RUN-2027-07-01-1.
- 2027-06-30: written in RUN-2027-06-30-1.

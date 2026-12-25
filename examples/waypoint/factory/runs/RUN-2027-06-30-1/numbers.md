---
id: RUN-2027-06-30-1-numbers
type: run
title: How each pilot figure was counted
status: draft
station: measure
owner: Sam Rivera
links: [MET-001, PRD-002]
sources: [signals/2027-02-26-pilot-guides-booking-data.csv, record/metrics/pilot-weeks-by-guide-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-double-bookings-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-calendars-by-guide-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv, signals/2027-06-30-late-payer-totals.md, record/metrics/other-solo-guides-2027-05-12-to-2027-06-22.csv]
updated: 2027-07-01
graded: none
light: green
---

# How each pilot figure was counted

Files are in `record/metrics/`, and each name ends `-2027-05-12-to-2027-06-22.csv`. Commands run through the skill's `read-export.mjs`.

Changed on 2027-07-01: the counts of closes for each guide were deleted, as guides were told. The totals file holds them added up, and was summed from the same export first. One case has moved to the right guide, G47.

## First count

| Figure | File | Options | Answer |
|---|---|---|---|
| Bookings | `pilot-weeks-by-guide` | `--sum bookings --where group=pilot` | 912 over 300 rows |
| Days open | `pilot-weeks-by-guide` | `--sum departure_days_open --where group=pilot` | 1,004 over 300 rows |
| Guides | `pilot-weeks-by-guide` | `--distinct guide --where group=pilot` | 50 |
| Double-bookings | `pilot-double-bookings` | `--by a_read_can_reach_it` | 15: 6 yes, 9 no |
| Connected | `pilot-calendars-by-guide` | `--by status_on_2027-06-22` | 44 connected, 3 removed, 2 never connected, 1 not read for 24 hours |
| Closes counted | `pilot-closes-totals` | `--sum value --where measure=closes_not_marked` | 398 |
| Tentative only | `pilot-closes-totals` | `--sum value --where measure=closes_only_tentative_and_never_firm` | 61 |
| Guides with such a close | `pilot-closes-totals` | `--sum value --where measure=guides_with_at_least_one_such_close` | 14 |
| Those guides' closes | `pilot-closes-totals` | `--sum value --where measure=closes_not_marked_of_those_guides` | 121 |
| Closes marked | `pilot-closes-totals` | `--sum value --where measure=closes_marked_as_own_booking` | 37 |
| Other guides' bookings | `other-solo-guides` | `--sum bookings` | 4,599 |
| Other guides' double-bookings | `other-solo-guides` | `--sum double_bookings` | 159 |

## Rates, and what one more case does

| Figure | Sum | Rate | What turns it |
|---|---|---|---|
| Headline | 15 of 912 | 1.64 per 100 | 16 gives 1.754, a miss. At 15, it holds down to 858 bookings |
| Diagnostic | 6 of 912 | 0.66 per 100 | 5 gives 0.55, a hit |
| Out of a read's reach | 9 of 912 | 0.99 per 100 | Baseline: 14 of 1,240, 1.13 |
| Days open | 1,004 against 968 | down 6.6% on 1,075, half the baseline | 37 fewer days |
| Connected | 44 of 50 | | 5 fewer guides |
| Tentative closes | 61 of 398 | 15.3% | 22 fewer, at the same 398 closes |
| Other solo guides | 159 of 4,599 | 3.46 per 100 | Weekly rate stays between 3.3 and 3.6 |

At the baseline rate, 912 bookings would have brought about 32 double-bookings. So the result is close to the target, and far from no change.

## Second count of the headline

Redone from the files by another route. No sub-agent was available, so the same agent did both.

| Guides by status on 22 June | Guides | Double-bookings | Bookings | Days open |
|---|---|---|---|---|
| Connected | 44 | 14 | 779 | 888 |
| Calendar removed | 3 | 0 | 71 | 55 |
| Not read for 24 hours | 1 | 0 | 24 | 22 |
| Never connected | 2 | 1 | 38 | 39 |
| **Total** | **50** | **15** | **912** | **1,004** |

| Week starting | Double-bookings | Bookings | Days open |
|---|---|---|---|
| 2027-05-12 | 2 | 129 | 167 |
| 2027-05-19 | 1 | 110 | 158 |
| 2027-05-26 | 2 | 128 | 157 |
| 2027-06-02 | 2 | 158 | 181 |
| 2027-06-09 | 4 | 192 | 172 |
| 2027-06-16 | 4 | 195 | 169 |
| **Total** | **15** | **912** | **1,004** |

## The six a read can reach

| Guide | What support noted |
|---|---|
| G47, G19 | The other calendar ran six and four hours behind |
| G29 | Not read for three days, as the link had changed |
| G20 | The calendar was not connected |
| G34 | The guide wrote it in two hours late |
| G08 | Written in 20 minutes before the booking, between two reads |

## Traps checked

- **Test accounts.** G99 has 6 rows, 12 bookings and 42 open days. Left out. With it, the headline would read 1.62.
- **Time zones.** The pilot exports use Europe/London. The baseline file names no zone.
- **Part periods.** Six whole weeks. The export ran on 24 June, two days after the window; the baseline file is dated five days after its own. Support says two later cases were for trips sold after 22 June, so they stay out. Another late ticket could still come.
- **Unequal windows.** Rates, not totals. Days open is held to the PRD's own six-week figure.
- **Who is missing.** All 50 invited guides count, connected or not.
- **Changed definition.** The baseline and the pilot use support's tag. The pilot also asks the guide where the other sale was made, each time.
- **Repeats and blanks.** No repeated rows. Nine blank support notes, all on cases a read cannot reach.
- **Season.** Winter against spring. Other solo guides are the only same-weeks check. They have no earlier figure and were not matched.
- **More than one change.** `launch/` was not read, so other changes in the window are not ruled out.

## What the data showed, and what was put right

- **One case was on the wrong guide.** It named G45, who never connected. It should be G47, and now is. The counts of 15 and 6 do not change.
- **Undone marks are counted.** The export's note first said they were left out. It was corrected: a mark later undone puts its close back in the count, as rule 23 says.
- **Tentative closes sit with 14 guides.** They had 121 closes, and 61 were tentative only. The other 36 guides had none.

## Late payers

Engineering's totals of 30 June: 11 bookings paid for after a close, and two of those later cancelled by the guide. They are in `signals/2027-06-30-late-payer-totals.md`. They cannot be counted again, because the closing times are gone.

## Due calls with no data here

DEC-012, DEC-013, DEC-019, DEC-059 and DEC-061 need things support or Sam Rivera asks guides, which no export holds. They do not rest on these metrics, so they stay with `check-factory`.

---
id: RUN-2027-03-11-1-audit
type: run
title: Label audit of MOD-002
status: draft
station: model
owner: Sam Rivera
links: [MOD-002, PRD-002]
sources: [models/MOD-002-calendar-closes-for-solo-guides.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, context/glossary.md, signals/2027-03-04-engineering-estimate.md]
updated: 2027-03-11
graded: none
light: green
---

# Label audit of MOD-002

Each `[E]` line was read against the file it cites, and every sum was worked again. No label changed.

## Backing words

| Line | Words in the source |
|---|---|
| Departure's span | "one lasting several days runs to the end of its last date" |
| Closed | "takes no new bookings" |
| Clash | "a booking, or a seat held for a traveller, on a departure that a busy time overlaps" |
| Mark | "Waypoint then ignores that busy time for that departure" |
| Rule 17, in R1 | "every departure it closed stays closed until a read works or the guide removes the calendar" |
| Failed reads, in R1 | "11 of 14 failed reads worked again within two hours" |
| Hold | "Ends after 48 hours with no reminder to anyone." |
| Above 0.10 | "Above one in ten, rule 10 is looked at again" |

## Pairs

Set against PRD-002's rules, D1 to D10 and the six earlier decisions its rules cite. A root decision counts once, with its D.

| Invariant | Shares a term with | Pairs | Breaks |
|---|---|---|---|
| INV-1 | Rules 9 to 12, 28; D6; DEC-008, DEC-012, DEC-013, DEC-019 | 10 | 0 |
| INV-2 | Rules 9, 15, 16, 17, 20, 24, 26, 27, 28; D1, D4, D5, D6, D9 | 14 | 2: rule 17 (R1), rule 15 (R3) |
| INV-3 | Rules 5, 7, 15, 16, 17, 20, 24, 25, 28; D1, D3, D10 | 12 | 2: rule 17 (R1), rule 5 (R2) |
| INV-4 | Rules 13, 14, 15, 24, 25, 28; D2, D3; DEC-007 | 9 | 1: rule 14 (R4) |
| INV-5 | Rules 13, 14, 24, 25, 28; D1, D2, D3; DEC-007 | 9 | 1: rule 25 (R6) |
| INV-6 | Rules 9, 10, 16, 23, 24, 28; D1; DEC-008 | 8 | 2: rule 24 (R5), rule 10 (R7) |
| INV-7 | Rules 4, 5, 6, 7, 17, 20, 23, 24, 27; D1, D5, D10; DEC-022 | 13 | 0 |
| Total | | 75 | 8 |

## Confidence caps

R1, R2 and R5 rest on DEC-059 (0.4). R4 and R6 rest on DEC-060 (0.4). R7 rests on DEC-008 (0.5). R3 rests on no decision. The model is no surer than its lowest row, 0.4.

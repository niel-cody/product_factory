# The model format

One file, `models/MOD-n-<slug>.md`, for one release. An engineer or a tester should read it in one sitting: 1,500 words at most, everything after the frontmatter counted except the `[E]`, `[I]` and `[A]` labels.

The examples are from Waypoint, the invented marketplace. Every rule, id and number in them is made up to show the shape.

## Frontmatter

```yaml
---
id: MOD-n
type: model
title: Seats and calendar closes, release 1
status: draft
station: model
owner: Sam Rivera
links: [PRD-n, PRD-n-grill, DEC-n]
sources: [prds/PRD-n-<slug>.md, context/glossary.md]
evidence: 0.55
updated: 2026-12-21
graded: none
light: green
---
```

The owner is the PRD's owner, a person. `links` holds the PRD, its grill record and every decision a row cites.

## Sections, in order

| # | Heading | Holds |
|---|---|---|
| 1 | Header | Six short lines |
| 2 | Terms | One line per term |
| 3 | Things that change together | One row per group |
| 4 | Invariants | Up to eight, each under its own `### INV-n` heading with one table |
| 5 | Reconciliation | One row per break |
| 6 | Change log | One line per version, the last five; earlier ones stay in the file's history |

## Header

```
Models: PRD-n, release 1, approved, updated 2026-12-20.
Leaves out: payouts and refunds; no rule in this release moves them.
Earlier models read: none.
Pairs: 31 share a term; 30 hold, 1 breaks (R1).
Confidence: medium (0.6); a pilot guide with two calendars would test INV-1 harder.
Check date: 2027-03-01, the PRD's headline check.
```

## Terms

List a term only if an invariant uses it. If the glossary already says it, point there.

| Term | Meaning here | Source |
|---|---|---|
| Busy time | A start and end the guide's calendar marks as taken | [E: prds/PRD-n-<slug>.md] |
| Seat | As the glossary has it | [E: context/glossary.md] |

## Things that change together

| Group | Changes in one step | Set off by | Crosses to |
|---|---|---|---|
| Departure and its seats | Open or closed, seats sold, seats held | A calendar read, a booking | Checkout, which has no model yet |

"Set off by" is the event. "Crosses to" is the edge with another area, and says so when that area has no model, because its rules were not checked.

## Invariants

```
### INV-1: a closed departure sells no new seat

Always true: seats sold after the close = 0. Source: rule 2. [E: prds/PRD-n-<slug>.md]

| Case (6 seats, 4 sold; example numbers) | Working | Holds |
|---|---|---|
| Closed at 09:00, buyer arrives at 09:05 | 0 sold after | yes |
| Two buyers arrive at 09:05 | 0 + 0 | yes |
| Hardest: a checkout for 2 starts at 08:59 and pays at 09:02 | 2 sold after, not 0 | no, R1 |
```

Each case stands alone and carries its own numbers, so no row depends on the one above. For a rule that moves no quantity (who may reopen a departure), the working is who tries and what they get.

## Reconciliation

| Row | Break | Options, recommended first | Confidence | Owner | Needed by | Settled by |
|---|---|---|---|---|---|---|
| R1 | INV-1 against rule 4: a checkout under way at the close | A: let it finish, at the cost of a possible clash. B: refuse the payment | medium (0.6) | Sam Rivera | 2027-01-08 | open |

- **Settled by** reads `open` until a recorded decision exists, then cites it. An answer in conversation does not close a row, because the record is what gets read back.
- **A proposed change** to an earlier model's invariant is a row too. Never edit that model here.
- **Rows append** and ids are never reused, so a story that cites R1 still finds it.

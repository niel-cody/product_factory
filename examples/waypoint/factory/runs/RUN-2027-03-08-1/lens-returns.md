---
id: RUN-2027-03-08-1-lens-returns
type: run
title: Flows and lens returns for RISK-002
status: draft
station: prd
owner: Sam Rivera
links: [RISK-002, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, context/strategy.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-03-04-engineering-estimate.md]
updated: 2027-03-08
graded: none
light: green
---

# Flows and lens returns for RISK-002

One doer ran the lenses in turn, because it could not start sub-agents. It had read every lens's questions before writing the first return, so the returns are one view, not five. Four lenses used their seat files in `councils/seats/`; safety used the fallback questions. No vertical starter folder is installed.

## Flows

| Flow | PRD-002 | Lenses |
|---|---|---|
| F1 Connect a calendar: its link is stored | rules 2 to 6 | security and privacy, legal and risk |
| F2 A read stores busy times | rules 5, 7, 8 | security and privacy |
| F3 A close, with a checkout under way or a held seat | rules 9, 13, 14, Q1, Q3 | money, legal and risk, operations |
| F4 A departure opens again, or a calendar is removed | rules 15, 16, 20 | operations |
| F5 A calendar cannot be read, or runs late | rules 17 to 19 | operations |
| F6 The account changes | Q4 | security and privacy, legal and risk |

Changing who may lead a trip: ruled out, no rule touches it.

## Returns

- **Money.** F3: a held seat paid for after the close (R2); a checkout that completes (R4); the guide's own Waypoint trip closing its departure (R1); an entry that is not a commitment (R12).
- **Security and privacy.** F1: the link leaks (R5). F2: titles or guests stored (R6). F6: an office sees a personal calendar (R3).
- **Legal and risk.** F1: the connect screen falls behind what is kept (R7). F3: payment for a held seat may meet Waypoint's terms, which no workspace file holds.
- **Operations.** F3: a clash seen late (R9). F4: removal puts taken times back on sale (R10). F5: a calendar that publishes late (R8); one that cannot be read (R11).
- **Safety.** Nothing on these flows: the guide still decides whether a trip runs.

## Merged and cut

- Held seat against Waypoint's terms: merged into R2, one flow and one failure.
- "Waypoint's database is breached": cut, true of any PRD.
- "Few guides connect": cut, a kill signal in PRD-002's stage table, not a risk to a person or to money.
- A request that breaks policy: none found, so no draft reply is needed.

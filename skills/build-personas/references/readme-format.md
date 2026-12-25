# The panel files: README and segments

Two index files. Councils and QA skills read these first, so they say at a glance who is on the panel, how well each is known, and where the gaps are.

## context/segments.md

```markdown
---
id: CTX-<n>
type: context
title: Market segments for <product>
status: draft
station: context
owner: <a person>
links: []
sources: [<signal files, and the vertical starter's segments.md if one exists>]
evidence: <share>
updated: <YYYY-MM-DD>
graded: none
light: green
---

# Market segments

## The axes

| Axis | Ends | Why it divides the market | Label |
|---|---|---|---|
| <axis>, <side> | <one end> to <other end> | <what people at each end need differently> | [E: <path>] |

Three to five axes. For a two-sided product, each axis takes one row per side of the market ("Scale, guides" and "Scale, travellers"), each cited to the file that shows that side. Take the axes from the vertical starter if one exists; otherwise propose them from the signals and say so. An axis the signals never split on is listed under "Considered and dropped" with the reason.

## The grid

Rows: <axis 1>. Columns: <axis 2>. Other axes appear as each persona's position. For a two-sided product a row may join side and scale, so the rows read as roles ("guide working alone", "organiser booking for a group").

| | <axis 2, end A> | <middle, if any> | <axis 2, end B> |
|---|---|---|---|
| <axis 1, end A> | covered: PER-001 | gap that matters | not a target |
| <axis 1, end B> | covered: PER-002, PER-003 | covered: PER-004 | not a target |

Each cell takes one of three marks, and no other:
- **covered**, with the persona ids.
- **gap that matters**: we sell or plan to sell here, and nobody on the panel lives here.
- **not a target**: a choice, with the reason and a link to where it was made. A gap with low stakes is marked this way, and its reason may point at a "will not do" line in `context/strategy.md`.

## Considered and dropped
- <axis>: <why the signals did not support it>
```

## context/personas/README.md

```markdown
---
id: CTX-<n>
type: context
title: Persona panel for <product>
...same fields as above...
---

# Persona panel

<One line: how many personas, the panel's evidence share, how many are proto-personas.>

## Roster

| Id | Name | Set | Cell | Evidence | Proto | Sources | Last validated |
|---|---|---|---|---|---|---|---|
| PER-001 | The solo weekend guide | panel | solo-weekend | 0.71 | no | 4 | 2026-12-20 |

Sets: panel, seat, test, anti. Proto is "yes" under 0.60 evidence.

## The grid
<The grid from segments.md, with persona names in the cells.>

## User panel
<The panel personas who sit on councils. Proto-personas listed with "(proto)" after the name.>

## Buyer and blocker seats

| Seat | Persona | Pays | Signs | Can say no | On what grounds |
|---|---|---|---|---|---|

## Anti-persona
<The one persona the product is deliberately not for, and the decision that made it.>

## Test personas

| Card | Type | Grounded in | Cast for |
|---|---|---|---|

## Gaps and validation plans

| Gap or proto | Why it matters | Plan | Due |
|---|---|---|---|

## Tests
- <date>: calibration, <result, merges proposed, and whether the marks came from a separate pass> [E: factory/runs/<run>/calibration.md]
- <date>: realism, <the decision used, marks: sounds right / off, and what changed> [E: factory/runs/<run>/calibration.md]
- <date>: safety scan, <result> [E: factory/runs/<run>/safety-scan.md]
- Test age: <the tests ran on date, in run>. Since then: <every rework and edit, by run>. None is taken to change the results. [A]

## Proposed changes
Contradictions from new signal, waiting for a person. Nothing here is applied until they agree.

| Persona | Line | New evidence | Proposed change | Decision |
|---|---|---|---|---|

## The call
<Which gap or proto-persona matters most, with baseline, trade-off, confidence and check date.>
```

## Rules for both

- Counts in the README (personas, proto-personas, evidence shares) are read from the persona files, never typed from memory, so the README cannot drift from the panel.
- The grid is the audit tool: a council convened on a decision that touches a "gap that matters" cell says so in its output.
- Every proto-persona and every test card under 0.60 appears with "(proto)" wherever the README names it, because councils copy names from here. The persona files themselves never carry "(proto)".
- Each name in the README is the persona's frontmatter title, word for word, with a "Proto-persona:" prefix swapped for "(proto)".

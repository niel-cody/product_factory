# The register format

One file, `prds/RISK-n-<slug>.md`, for one release. A leader should read it in three minutes: 1,200 words at most, everything after the frontmatter counted except the `[E]`, `[I]` and `[A]` labels.

The examples are from Waypoint, the invented marketplace. Every risk, id, rating and date in them is made up to show the shape.

## Frontmatter

```yaml
---
id: RISK-n
type: risk
title: Calendar sync release 1 risk register
status: draft
station: prd
owner: Sam Rivera
links: [PRD-n]
sources: [prds/PRD-n-<slug>.md, context/strategy.md]
evidence: 0.40
updated: 2026-12-21
graded: none
light: amber
---
```

`station` is `prd` when `write-prd` called it; otherwise the station that owns the subject. The owner is the subject's owner, a person. `light` is `amber` while a high-impact risk has no control.

## Sections, in order

| # | Heading | Holds |
|---|---|---|
| 1 | Header | Five short lines |
| 2 | Register | One table, up to twelve rows |
| 3 | Change log | One line per version, the last five; earlier ones stay in the file's history |

Flows, lens returns, cut risks and draft replies stay in the run folder.

## Header

```
Baseline: PRD-n, release 1, approved, updated 2026-12-20. Today support refunds clashes by hand.
Overall: 2 risks, 1 high impact with no control. Waiting for Sam Rivera: R1.
Confidence: medium; the pilot's first month of cancellations would change it.
Check date: 2027-03-01, the PRD's first check, until a release date is set.
Lenses with nothing to say: safety (no flow in this release changes who leads a trip).
```

## Register

| R | What could happen | Likelihood | Impact | Control | Owner | Date or trigger | Source |
|---|---|---|---|---|---|---|---|
| R1 | A traveller pays a deposit for a seat the guide sold elsewhere, because their checkout began before the calendar read | Medium | High | No control. Proposed: refund at once when the guide cancels; about 3 days' build | Sam Rivera | 2027-01-15 | [I] |
| R2 | A guide's private event title is stored with the busy time | Low | High | Planned: only start and end are kept (rule 1) | Sam Rivera | Before the pilot | [E: prds/PRD-n-<slug>.md] |

- **R** numbers are never reused, so a review that cites R2 still finds it.
- **What could happen** is one sentence: what goes wrong, to whom, on which flow.
- **Control** opens with "Exists today", "Planned", "No control" or "Accepted risk".
- **Date or trigger** is when the row is next read: a date, or an event someone will notice.

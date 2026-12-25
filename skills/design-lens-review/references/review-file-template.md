# The review file template

The shape of every review file, shared by `design-lens-review` and `user-panel-review`. Same order every time, so a reader who has seen one finds their way round any other. Drop a section only when it has nothing to say, and say so in one line.

**At most 1,500 words.** The members' full answers are in the run's `review-transcript.md`. The review holds what the owner must read to decide.

## Where it goes

Beside its subject: `designs/PRD-n/REV-n-design-lenses.md` or `REV-n-user-panel.md` for a design; beside the decision or build for anything else. The id is the next REV number in the workspace.

## Frontmatter

```yaml
---
id: REV-003
type: review
title: Design lens review of the calendar sync prototype
status: in-review              # only the owner sets approved
station: design-review
owner: Sam Rivera              # the subject's owner, a person
links: [DES-001, PRD-002]      # the subject first, then what it answers
sources: [designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, prds/PRD-002-calendar-sync-for-solo-guides.md]
evidence: 0.48                 # [E] labels over all labels, counted
updated: 2027-03-22
graded: none
light: green
---
```

Every screen, screenshot, persona file and signal a label cites is listed in `sources`.

## Sections

### 1. `## Verdict`

One line: pass, pass with changes or fail, with the confidence. Then the open blocker count. Then one line that always appears: for a user panel, "Proto-personas on this panel: <ids>." or "none"; for design lenses, how the lenses ran ("as separate sub-agents", or "these lenses were not independent"). Then two or three sentences: why, and the sharpest risk if the owner signs as it stands.

### 2. `## What was reviewed`

The subject and its version, the mode (prototype, built, screenshots or decision), the screens or sections judged out of the total, and what was not reviewed and why.

### 3. `## Success criteria`

Numbered, with the verdict bar. "Written before any member spoke on <date>."

### 4. `## Who sat`

| Member | Kind | File | Mark | Why seated |
|---|---|---|---|---|

Kind is lens, persona, seat or anti-persona. Mark is proto-persona, stale, brief incomplete or blank. Under it, **Left out**, one line each with the reason, and **Not in the room**, one line each with what it would have added. A roster line that states a fact carries a label. Never copy a persona's evidence share or dates; link its file.

### 5. `## Comparison`

Design lenses only. Each pattern, its source, and better, level or worse with the reason; or "Skipped:" and why.

### 6. `## Verdicts`

| Member | Verdict | Screens or sections judged | Core reason |
|---|---|---|---|

Each reason ends "(review transcript)". Proto-personas are marked in the member cell.

### 7. `## Findings`

One row for each finding, whoever raised it, worst first. Three members who saw the same fault make one row with three names, because a fault told three times reads as three faults.

| # | Severity | Where | What is wrong | Raised by |
|---|---|---|---|---|
| 1 | major | `clashes.html` | "This is my Waypoint booking" does not say it puts the date back on sale | Content, Usability |

- **Severity** is blocker, major or minor. Where two members rate one fault differently, take the higher.
- **Words on a screen** are quoted exactly, from the version reviewed.
- **What a member said** ends "(review transcript)" with no label; one such line above the table covers every row. A fact the reviewer adds carries its own label.
- **On a user panel**, add a column for the persona file's section the finding rests on, with that line's label, and write "proto-persona" beside the name where it applies.

### 8. `## Clashes`

| # | Clash | Side A | Side B | Real or cosmetic | Outcome | Change |
|---|---|---|---|---|---|---|

Each side in its own member's terms, proto-personas marked. Outcome: resolved (name the rule that decided it), changed option, accepted trade-off (name what is given up) or escalated (to the owner or `convene-council`).

### 9. `## Changes required`

Above the table, one line says who owns the changes and when they are needed. Name an owner on a row only where it differs. A change to words or rules the PRD sets is a change to the PRD, and belongs to its owner.

| Id | Answers | Change |
|---|---|---|
| REV-003-C2 | 2 | Say above the button that marking puts the date back on sale |

Ids are the review id plus `-C` and a number. Then quote what the owner said to each: do it, not now with a reason, or no with a reason.

### 10. `## Blockers`

| Id | Finding | Resolved by | Date | Status |
|---|---|---|---|---|

Resolved by is one of two things: "change re-reviewed: <members> now <verdict>" with the screens re-read, or the owner's decision quoted word for word with `[E: <name>, <date>]` and a decision file where it outlives the review. Status is open or resolved.

### 11. `## Output contract`

| Part | Value |
|---|---|
| Baseline | What was reviewed and its version; the screens judged out of the total; who sat |
| Trade-off | What the changes cost, and what shipping without them risks |
| Confidence | Band and number, any cap and its reason, and what would move it |
| Check date | `YYYY-MM-DD`, and exactly what is read then |

### 12. `## Done check`

| Criterion | Met | Evidence |
|---|---|---|

Met is met, partly met or not met, and nothing else.

### 13. `## Next step`

One line: re-review after the changes, hand a clash to `convene-council`, or move to stories.

### 14. `## Sign-off`

```
Owner: Sam Rivera
Signed: (blank until the owner signs)
Overrule: (blank, or what the owner decided instead and why)
```

### 15. `## Runs`

Cite `review-transcript.md` in the run folder and say how the members ran: sub-agents, headless calls with no tools, or passes one after another. If one after another in one context, write "This review was not independent" and why. Add one line per re-review: date, members, screens.

## The track-record row

| Date | Skill | Artifact | Call | Confidence | Check date | Outcome | Note |
|---|---|---|---|---|---|---|---|
| 2026-12-21 | design-lens-review | REV-001 | Pass with changes: DES-001 | 0.6 | 2027-01-08 | open | |

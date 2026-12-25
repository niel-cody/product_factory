# The design front file template

The front file is the design artifact: the chief reads its frontmatter, reviewers start from its table, and the grader checks the prototype against it. It sits in the design folder as `DES-n-<slug>.md`. Keep the sections in this order; drop one only when it has nothing to say, and say so in one line.

````markdown
---
id: DES-001
type: design
title: Calendar sync for solo guides prototype
status: draft
station: prototype
owner: Sam Rivera                 # the PRD's owner, a person
links: [PRD-002, PRD-002-grill, MOD-002, PER-001, DEC-022, DEC-059]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, decisions/DEC-022-feed-link-kept-secret.md, decisions/DEC-059-guide-marks-own-booking.md, context/glossary.md, context/personas/solo-guide.md]
updated: 2027-03-24
graded: none
light: green
---

# Calendar sync for solo guides prototype

Open [index.html](index.html) in any browser, straight from the disk. No build step, no network.

## Baseline

- PRD: PRD-002, updated 2027-03-24. The grill record has no open branches.
- Stories read: none. STORY-026 to STORY-031 were cut after the screens were built.
- Built to a later decision: <the decision, its call and the screen, or none>.
- Who it is for: PER-001, the solo guide, on a phone 390 pixels wide.

## Conflicts

| PRD line | Story line | Built to | Why |
|---|---|---|---|

## Flows and states

| # | Flow (actor) | State | Screen | Shows | Words | Question |
|---|---|---|---|---|---|---|
| 3.1 | Run the guide calendar (solo guide) | refused: reopen while busy | [departure-reopen-refused.html](departure-reopen-refused.html) | Rule 15: nobody can reopen it while a calendar shows the time as busy | PRD for the refusal; the rest drafted | |

Every row links its screen. The order matches the map.

## Questions with recommended answers

| Id | Screens | The gap | Recommended answer | Owner |
|---|---|---|---|---|
| Q-P1 | [calendar-first.html](calendar-first.html) | What a guide who is not invited sees | No offer to connect, and no mention of it | Sam Rivera |

The prototype shows each recommended answer, inside the drafted marker, until the owner answers.

## Drafted words

<n> of <m> screens carry drafted words; <k> strings in all. Every one sits inside the drafted marker. Reviewers judge them as proposals.

## Illustrative data

Values invented because the workspace gives none, each with the screens that use it.

## Not shown

Criteria no screen can show, each with the reason: "Rule 7, deleting ended busy times. Nothing on a screen changes when it happens."

## Screenshots

`screens/`, one per screen; or the reason they were skipped ("no browser in this client").

## Output contract

| Part | Value |
|---|---|
| Baseline | PRD-002 as updated 2027-03-24; no story was built to |
| Trade-off | What is not shown, and the questions the prototype assumes an answer to |
| Confidence | High, medium or low, and what would change it. High only when every planned state exists and every assumption is a listed question |
| Check date | The design review date, and what it reads: every blocker raised against these screens |

## Change log

- <YYYY-MM-DD>: <what changed, the screens, and the finding or question it answers>.

## Comments
````

## Rules for filling it

- `owner` is the PRD's owner, because the design answers their PRD.
- `links` holds the PRD, its grill record, every story read and every decision the screens build to. Each id must exist.
- A design makes no labelled claims, so it has no `evidence` field. Where the front file reports a fact about the PRD or a story, it cites the section, as the baseline above does.
- Every screen named in the table exists, and every screen in the folder is in the table.
- The change log names each screen changed and why, because a review cites screens by name and needs to know what moved since it read them.

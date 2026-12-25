# The release build brief

One page for whoever builds, a coding agent or a team. It says what order to work in and where the bar is. It is not the `## Build brief` inside each story, which covers that story alone; this one covers what no single story can.

**At most 500 words.** Over that, cut in this order: anything a story already says, background, then reasons. Never cut the not-building list, the held rows or the bar.

## Where it goes

`stories/REL-n-build-brief.md`. Take the next free REL number, and use the same number for the release's folder in `launch/` later.

```yaml
---
id: REL-001-build
type: release
title: Build brief for calendar sync, solo guides
status: draft
station: build
owner: Sam Rivera
links: [PRD-002, STORY-090, STORY-091, STORY-092]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, context/glossary.md]
updated: 2027-03-29
graded: none
light: green
---
```

`links` names the PRD and every story in the release. `sources` names every file the brief points to.

## The parts, in order

| Part | What goes in |
|---|---|
| **What this release does** | One sentence, from the PRD |
| **Where the code goes** | Repo or folder, branch, and the module to start in if the code has been read. Otherwise "the builder picks and says why". Never invent a module name |
| **Stand-ins** | For a new app only: what the stories call "as today" or "do not touch", which does not exist yet. The first story makes the smallest version. Say what is simulated |
| **Before code** | Each approval or step a story or the PRD asks for first, and where it is recorded or whose answer it waits on. Leave out if none |
| **Order** | The table below |
| **Words** | Up to eight settled terms the code and screens must use, each pointing to `context/glossary.md` or the model. If the two differ, say which wins |
| **Not building** | What a builder might add in good faith, each with where it was ruled out |
| **Checks to run** | The exact commands, and when: after each story, and on the finished build. If the code has none yet, the first story sets one up |
| **The bar** | The three lines below, word for word |
| **Done** | What each story needs before it counts, and who signs off, by name |

### Order

| # | Story | Waits on | Criteria | Scenarios to pass | Held, do not guess |
|---|---|---|---|---|---|
| 1 | STORY-090 | none | AC1 to AC4 | S01 to S07 | none |
| 2 | STORY-091 | STORY-090 | AC1 to AC5 | S01 to S09 (8); S07 after STORY-092 | S10: Sam Rivera by 2027-04-02 |
| 3 | STORY-092 | STORY-090 | AC1 to AC3 | S01 to S06 | none |

Ids only. When numbers in a range are retired or folded, put the live count in brackets, as in row 2. Name a scenario that needs a later story, and that story: it runs then, and its own story is not done until it does. The builder opens the story and its basis for the rest.

### The bar

> - Do not change a criterion, a scenario or an expected value. If one looks wrong, stop on that story, write what and why in the build notes, and ask its owner.
> - Write the story's checks first, and keep the output that shows them failing.
> - Say what you simulated. A part that only looks finished must be named.

## An excerpt

From the first real one, `stories/REL-001-build-brief.md` in the Waypoint example. The ids in the table above are made up.

> **Not building.** A check the moment a departure moves: it waits for the next read (PRD-002 D11). Stopping a traveller before they pay (DEC-063).

Both of those are things a helpful builder adds unasked. That is the test for a line on the not-building list.

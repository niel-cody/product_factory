---
id: RUN-2027-03-26-1
type: run
title: Hand release 1 to a coding agent
status: draft
station: build
owner: Sam Rivera
links: [PRD-002, REL-001-build, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/REL-001-build-brief.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-24-2/input.md, factory/runs/RUN-2027-03-25-1/grader.md]
updated: 2027-03-26
graded: none
light: green
---

# Hand release 1 to a coding agent

Asked: run `stories-to-build` on PRD-002's six stories, steps 1 to 4. No code yet, and no grade.

## Route

Sam Rivera settled it: the coding agent route, all six stories, into `build/` in this workspace. A small working app on the person's own machine, with invented data. Real calendar hosts, payment and accounts are simulated.

## Step 1: ready

All six stories and their bases are graded pass. `bar.json` holds them as they stood on 26 March 2027.

| Story | Criteria | Example rows | Live scenarios | Held |
|---|---|---|---|---|
| STORY-026 | 8 | 14 | 16 | 0 |
| STORY-027 | 7 | 10 | 15 | 0 |
| STORY-028 | 7 | 10 | 16 | 0 |
| STORY-029 | 8 | 11 | 16 | 0 |
| STORY-030 | 5 | 9 | 15 | 0 |
| STORY-031 | 7 | 9 | 15 | 0 |
| Total | 42 | 63 | 93 | 0 |

## Step 3: order

Number order, the one Sam Rivera agreed on 24 March. Each story comes after those its basis waits on, and there is no loop.

Three scenarios need STORY-031, because they remove a calendar: STORY-029 S15 and S16, and STORY-030 S05. They run once it is built. Putting STORY-031 before STORY-029 would not help: its S05, S06, S14 and S16 rest on a marked time.

## For Sam Rivera, before any code

| # | Question | Why it needs an answer | Recommended |
|---|---|---|---|
| 1 | Do you and Ellis Marr approve the tests? | Every story's Done line asks for both before the build. The 25 March grade says it comes next, and no file records it | Yes, once both have read the 93 rows |
| 2 | May this practice app have screens now? | PRD-002, Order 2, says no screen is built until five guides have tried the prototype, by 2 April | Yes. It is not the pilot build. If the guides change a screen, this app changes too |

The yes to hand over (step 5) waits on both.

## Gate

- Action class of the writes: write-workspace-draft, Green. The code itself will be write-external-tool, Amber.
- Autonomy level: 1.

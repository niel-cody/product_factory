---
id: RUN-2027-03-25-1-story-changes-b
type: run
title: Story changes for STORY-029 and STORY-031
status: draft
station: test-basis
owner: Sam Rivera
links: [PRD-002, STORY-029, STORY-031]
sources: [factory/runs/RUN-2027-03-25-1/sam-answers.md, prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-03-25
graded: none
light: amber
---

# Story changes for STORY-029 and STORY-031

Both stories are approved. The changes are in the files. Sam Rivera answered on 2027-03-25: "Yes to all ten." STORY-030 does not change.

| Where | Carries | Before | After |
|---|---|---|---|
| STORY-029 AC4 | G02 | Given a marked entry, When it changes in the guide's calendar, Then it counts again until marked afresh. | Given a marked entry, When its start or end changes, Then it counts again until marked afresh. |
| STORY-029 AC6 | G01, G02 | If a mark is undone or its entry changes, it returns, counted once. | If a mark is undone or its entry's times change, it returns, counted once. When a busy time ends, the close keeps its place. |
| STORY-031 Must hold | G01 | A deleted link leaves no copy, logs included (Rules 6 and 20). | A deleted link leaves no copy, logs included (Rules 6 and 20). Backups may hold it until they expire, but no restore brings it back. |
| STORY-029 brief, Must hold | Room | Build the counts and closing times first: no screen (Order 2). | Build the counts and closing times first (Order 2). |
| STORY-029 E11 | Room | 1 counted, not 2 | 1 counted |
| STORY-029 AC5 | Room | a second count rises too. | a second count rises. |
| STORY-031 Out of scope | Room | Ending sync for everyone, with 14 days' notice: not planned | Ending sync for everyone: not planned |
| STORY-031 Out of scope | Room | Pilot counts and closing times, which stay: STORY-029 | Pilot counts and closing times: STORY-029 |
| STORY-031 first tests | Room | End to end, AC1 and AC2: tick one, remove, the rest open. Fails if | End to end, AC1 and AC2. Fails if |
| STORY-031 first tests | Room | AC4 to AC6: order and permission. | AC4 to AC6: order, permission. |

The rows marked Room cut words the rest of the story or PRD-002 already says, so each story stays at 700 words or fewer.

In both, `updated` becomes 2027-03-25 and `sources` gains `factory/runs/RUN-2027-03-25-1/sam-answers.md`.

**PRD-002:** rule 24 now says "If its start or end changes, it counts again", on Sam Rivera's yes the same day.

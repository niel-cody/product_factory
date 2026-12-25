---
id: RUN-2027-05-11-3-build-order
type: run
title: The fixes for F32, F33 and F34
status: draft
station: build
owner: Sam Rivera
links: [STORY-029, BUG-005]
sources: [factory/runs/RUN-2027-05-11-3/sam-answers.md, build/README.md]
updated: 2027-05-11
graded: none
light: green
---

# The fixes for F32, F33 and F34

| Finding | Changed in `build/` | Its check |
|---|---|---|
| F32 | `lib/store.mjs`: an id is random, and no count is kept | S23, which failed first |
| F34 | `lib/store.mjs`, `lib/counts.mjs`: log lines from before 1 July go at the first move of the clock past it | S23, which failed first |
| F33 | `lib/counts.mjs`: so does the time a date reopened | S24, which failed first |

One cause sits behind these and F31: the build deleted the closing times by name, and nothing looked at what else pointed at them.

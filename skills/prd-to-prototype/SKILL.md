---
name: prd-to-prototype
description: >-
  Builds a clickable HTML prototype from a PRD and its stories: every flow and every state,
  planned before it is built, opening from the file system with no build step or network.
  Use for "prototype this PRD", "mock up every state", "make the PRD clickable". Do NOT use to
  review a design (design-lens-review or user-panel-review), to cut a PRD into stories
  (prd-to-stories) or to build a version that really works (stories-to-build).
license: Apache-2.0
metadata:
  tier: workflow
  stage: design
  station: "7"
  status: new
  tested-on: claude-opus
---

# PRD to prototype

## What it is

Turns a grilled PRD into a clickable prototype that people can open from their disk and walk through: every flow, every state, each screen tied to the rule it shows. It speeds up the first mock-up round, the one a product person usually draws for the happy path the night before the design review.

The one principle: **every state, not the happy path.** Most design faults hide in the empty, waiting, refused and broken screens nobody drew, so the plan lists every state before any screen is built, and a state the PRD implies but does not describe becomes a question with a recommended answer, never a quiet invention.

## The map

| Reads | Writes |
|---|---|
| The PRD in `prds/`, as amended by its grill record, and the decisions it links, through the docs adapter | `designs/PRD-n/`: the front file `DES-n-<slug>.md`, `index.html`, one HTML file per state, `style.css`, through the designs adapter (html by default, [ADAPTER.md](../../adapters/html/ADAPTER.md)) |
| The stories linked to the PRD in `stories/`, if any, and any later decision they cite | `designs/PRD-n/screens/`: a screenshot per screen, where the client can take them |
| `context/glossary.md`, the personas the PRD names, and the workspace's own style file if one exists | The DES id in the PRD's links and Related line |
| `.factory/config.yaml` for the designs adapter and teach mode | One row in `record/track-record.md` |

When the designs adapter's tool cannot be reached, write html files and say so.

## Mode

| Action | Class | Light |
|---|---|---|
| Write or rewrite the prototype folder while the design is a draft | write-workspace-draft | Green |
| Add the DES id to an approved PRD's links and Related line | amend-approved-artifact | Amber: show the exact two lines and wait |
| Write the prototype into a design tool through another designs adapter | write-external-tool | Amber |
| Host the prototype on the web or send it outside the workspace | publish-or-send | Red |
| Delete a screen or the folder | delete | Red; take a dropped state off the map instead |

The skill never edits the PRD's content. A gap, a clash or a better wording it finds becomes a question in the front file for the PRD's owner, because the PRD is theirs to change.

## Workflow

1. **Find the PRD and its state.** Read the PRD, its grill record and every decision it links; read any stories linked to it. On the line the prototype comes before the stories, so "none yet" is the usual answer. If the grill has open branches, say so and offer `grill-me`; go on only on the person's yes, and record that in the front file. Done when the PRD's `updated` date, its status and the list of stories read are written down as the baseline.
2. **Settle what to build to.** Where a story and the PRD disagree, the PRD wins and the conflict is noted. Where a story cites a decision later than the PRD records, build to the decision and note it. Done when every conflict has a row in the front file.
3. **Plan the flows and states.** Follow [states.md](references/states.md): the flows in the order a user meets them, each walked through the full state list, and each action walked through its four questions; for each state, the rule, story criterion or decision it shows, and whether its words come from the PRD or will be drafted; the open questions, each with a recommended answer. Show the plan before building, because a missing flow costs a line now and a screen set later. Done when the person has confirmed or redirected it.
4. **Build the base screen.** Write `style.css` and the first state of the first flow to [screen-rules.md](references/screen-rules.md): realistic data from the workspace, PRD words word for word, drafted words inside the drafted marker. Done when it opens from the disk with no network and passes the checklist in screen-rules.md.
5. **Build each further state.** Copy the closest finished screen and change only what differs, so the difference between two states is the thing a reviewer sees. Keep data consistent across screens: the same departure has the same date everywhere. Done when every state on the plan has its file.
6. **Annotate.** Give each screen its note: what it shows (the PRD rule, story criterion or decision), as a statement, and any question with its recommended answer. Done when no screen lacks a note.
7. **Organise the map and the front file.** Write `index.html` with one section per flow, frames in the order a user meets them. Write the front file from [design-file-template.md](references/design-file-template.md). Done when every screen is on the map and in the front file's table.
8. **Verify.** Run `node scripts/check-prototype.mjs <folder>` from this skill's folder until it prints ok, then the rest of the verify checklist in screen-rules.md by eye: no placeholder text, every planned state present and linked from the map, every link resolving, nothing reaching off the machine, accessibility basics, screenshots or a line on why not. Done when every item passes.
9. **Link and hand over.** Show the person the exact lines that add the DES id to the PRD, and add them on their yes. Write the track-record row. Hand the front file and folder to `verify-before-send` as the grader. Offer `design-lens-review` and `user-panel-review`, the next station. Done when the grade is written and the PRD link is added or waiting with the exact change shown.

**Splitting the work.** After step 4, where the client has sub-agents, build one flow per sub-agent, each given only its plan rows, the base screen, `style.css`, screen-rules.md and the PRD sections those rows cite. Run step 8 as a fresh pass that sees only the folder and the plan. Without sub-agents, build flow by flow in sequence and finish each before the next.

When `.factory/config.yaml` has `teach: true`, add that step's note from the teach notes after each step.

## Definition of done

- Every flow and every state on the plan has a screen, on the map in the order a user meets it, and every screen links back to the map.
- Every screen names the PRD rule, story criterion or decision it shows. Every state the PRD implies but does not describe is a question with a recommended answer.
- Screen words the PRD gives appear word for word; every other word on a screen sits inside the drafted marker. No placeholder text anywhere.
- `scripts/check-prototype.mjs` passes: 24 screens or fewer, every one on the map, nothing reaching off the machine, every control labelled.
- Every file opens from the disk with no build and no network, and every relative link resolves.
- Accessibility basics hold on every screen: language set, one heading at the top, labelled controls, visible focus, contrast of at least 4.5 to 1, nothing shown by colour alone.
- The front file has valid frontmatter, the flows and states table, the conflicts, the questions, the drafted words count and the output contract.
- The PRD links to the design, or the exact change is shown and waiting on an approved PRD.
- Screenshots sit in `screens/`, or the front file says why they were skipped.

## Output contract

The front file makes one call, that the prototype covers the PRD, and carries:

- **Baseline:** the PRD id and its `updated` date, and the stories read.
- **Trade-off:** the criteria not shown on any screen and why, and the questions the prototype assumes an answer to.
- **Confidence:** high only when every planned state exists and every assumption is a listed question; otherwise medium or low, with what would raise it.
- **Check date:** the design review, when `design-lens-review` and `user-panel-review` read it.

One row goes to `record/track-record.md`: the date, `prd-to-prototype`, the DES id, the call, the confidence, the check date, outcome `open`.

## Teach notes

What each step does, why it matters and what a strong product person watches for: [teach.md](references/teach.md).

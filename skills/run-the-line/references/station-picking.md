# Picking the station

How the chief marks each station for one idea and picks the next one. Everything here reads frontmatter, except the two conditions at the end, which read one artifact's body and quote the line that decided them.

## Building the chain

1. Start with the idea file.
2. Add every artifact whose `links` include the idea's id, and every id in the idea's own `links`.
3. Repeat from each artifact added, until nothing new joins. Never walk through another idea: when the walk reaches a second idea file, note the link and go no further from it, or every artifact of that idea joins this chain too.
4. Leave out artifacts with `status: retired`. Keep `superseded` ones only to follow their link to the replacement.

An artifact belongs to one idea's chain when it links there by a path that passes through no other idea. If it links to two ideas directly, it counts for both, and the chief asks which idea it serves before marking a station done with it.

## Marks

| Mark | When | What the chief does next |
|---|---|---|
| **Done** | An artifact of the station's output type sits in the station's folder, in the chain, with `graded: pass` and a `station` equal to this one or a later one in the line | Moves past it |
| **In progress** | Such an artifact exists but is `graded: none`, `graded: fail`, or carries `light: amber` with a change still waiting | `none`: grade it (step 7). `fail`: offer rework with the last findings. Amber: put the waiting change to the person again |
| **Skipped** | `enabled: false`; or `optional: true` and `run_if` read as no; or a person switched it off for this idea in an earlier run record | Moves past it and says so on the board |
| **Missing** | No such artifact | A candidate for the next station |

Matching details:

- **Suffixes.** A station with `suffix` in its output (`grill`, `basis`, `results`) matches only ids with that suffix: `PRD-002-grill`, `STORY-026-basis`.
- **Per story.** Stations whose output is one file per story (`test-basis`, `build`, `verify`) are done only when every story in the chain has its file or has moved to that station and passed.
- **Repeated types.** `stories` and `build` both output stories. A story counts for `build` only once its `station` is `build` or later.
- **No output.** A station with `output: { type: none }` is never delegated as a write. `ready` is done when every output of its `needs`, skipped stations aside, is `graded: pass`; the chief records that in a run record. Any other `none` station, such as `read-back`, is delegated to its skill and judged by its `done_when`.

## The pick

Walk the stations in the order of `factory/line.yaml`. The first one marked missing or in progress whose `needs` are all done or skipped is the pick. A person may name a station ("run the stories station on IDEA-002"); honour it when its needs are done, and say which earlier station it skips past if any is not.

Branches are fine. `prototype` and `stories` both need `grill`; walking in order takes the prototype first, and the next run takes the stories.

## The two conditions

| Field | How to read it | When it is no |
|---|---|---|
| `run_if` | Read the body of the first output in the station's `needs` (for `model`, the PRD). Answer yes or no and quote the sentence that decides it | Mark the station skipped, with the quote, in the run record |
| `also_if` | The same, for the extra skills in `also` | Run only the main skill |
| `proceed_if` | Read the verdict line of the decision (for `verdict`, "Go", "Not yet" or "No") | The line stops for this idea. Say the verdict, link the decision and give its check date. A later Go, in a new decision that supersedes it, reopens the line |

When a condition cannot be read either way, ask the person once and record the answer, because a guess here sends an idea down the wrong path for every later run.

## The board

Show it before every station worked, so the person sees why the chief picked what it picked. An example, on the Waypoint workspace:

| Station | Mark | Artifact |
|---|---|---|
| signal | done | IDEA-002 |
| research | done | RES-002 |
| verdict | done (Go) | DEC-002 |
| prd | in progress (graded none) | PRD-002 |
| grill | missing | |

Next: grade PRD-002 at station prd.

## When the line cannot move

| Situation | What to say |
|---|---|
| The station's skill is not installed | Which skill the station needs, and that the person can install it or switch the station off |
| A need is skipped and nothing else feeds the station | Which need, and that the station has nothing to work from |
| Two artifacts of the same type claim the same station for one idea | Both ids; ask which one stands and offer to mark the other superseded |
| A linked id does not exist | The broken link; the workspace check will fail on it too |

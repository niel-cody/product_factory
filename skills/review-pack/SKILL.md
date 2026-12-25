---
name: review-pack
description: >-
  Builds a short decision pack for a leadership or roadmap review: a front page, then one page a decision
  with the recommendation, evidence, cost, case against and what happens if nobody decides.
  Use for "I'm in front of the execs on Thursday", "prep the quarterly review", "what should leadership
  decide". Do NOT use to get the leadership view (leadership-review), to win one person over
  (stakeholder-case) or to launch a release (launch-pack).
license: Apache-2.0
metadata:
  tier: job
  stage: all
  station: "any"
  status: new
  tested-on: claude-opus
---

# Review pack

## What it is

What a leadership group needs in front of it to decide, and nothing else. It covers a slice of the backlog or one bet, five decisions at most. It speeds up the evening before the quarterly review.

The one principle: **every page asks for one decision this room can make today.** A page that asks for nothing is an update: send it round another way. An item without the evidence to decide on stays out, because a room that is asked will answer, ready or not.

## The map

| Reads | Writes |
|---|---|
| The slice: ideas, PRDs and releases, through the ideas and docs adapters | `ideas/REV-<n>-<slug>.md`, `type: review`, beside the backlog it reviews, through the docs adapter |
| Council verdicts in `decisions/`, and reviews beside them, as they stand | `fit-check.md` in the run folder |
| `signals/`, `record/metrics/`, `context/strategy.md`; `record/track-record.md` for calls that missed | One row a recommendation in `record/track-record.md` |

The front page, the decision page and the evidence scale are in [the pack format](references/pack-format.md).

## Mode

| Action | Class | Light |
|---|---|---|
| Read, check fitness, write the pack | write-workspace-draft | Green |
| Put the pack in a docs tool other than files | write-external-tool | Amber |
| Send, present or share it, however small the group | publish-or-send | Red: a person does it |

It reads council verdicts and never runs one again. If a verdict is missing or older than the evidence, say so on the page and name `convene-council` or `idea-to-verdict` as the next step.

## Workflow

1. **Fix the room.** Which meeting, its date, who will be there, and what they have the power to decide. Look first; ask only for what no file says. Done when all four are known, or marked unknown on the front page.
2. **Gather the candidates.** Everything in the slice that waits on a choice: verdicts not acted on, goals the evidence no longer supports, spending to start or stop, and every open row in the track record whose check date has passed. Done when each has a source.
3. **Check each is fit to decide on.** It has a problem, a metric with a baseline, evidence that has been checked, and an owner. Then two more tests: does it need this room, and would waiting cost anything? Record a yes or no for each in `fit-check.md`. An item that fails goes under "Not in this pack" with the reason and what would bring it in. If one person can settle it alone, name them and leave it out. Done when every candidate is in or out.
4. **Cut to five, and order them.** The most costly to delay goes first, by the date the choice closes and what is lost then. If more than five are fit, the rest wait, named. If none is fit, say so and recommend cancelling the item or the meeting. Done when the order has a reason a reader can check.
5. **Show the outline.** The decisions, one sentence each, in order, and the list left out. Done when the person has seen it.
6. **Write the decision pages** to [the format](references/pack-format.md), 250 words at most each. Write the case against first, as the person who most disagrees would put it, from the council's record or a source. If it changes your mind, change the recommendation. Set the confidence last: list every source, spec, verdict, decision and target the recommendation leans on, and go no higher than the lowest of them, naming it. Done when every part is filled, or says "not known" and who would know.
7. **Write the front page last**, 200 words at most. A fact that sets the order carries its source here too. Done when someone who reads only that could vote.
8. **Trace every number.** Open the source of each figure, check it, and do each sum again, dates counted in weeks included. A figure on two pages reads the same on both. Then hand the pack to `verify-before-send`. Done when it passes.
9. **Record and hand back.** Write a track-record row for each recommendation. Then give the person the pack, what was left out, the figure most likely to be questioned, and what is still unknown. After the meeting, each answer goes to `decision-log`. Done when the rows exist and the person has the pack; they send it.

With sub-agents, give each page at step 6 its own, then read the pages together for clashes. Without them, write the pages in turn.

## Definition of done

- One to five decisions, each one sentence that can be answered with yes, no or a choice.
- The front page is 200 words or fewer, and each decision page 250 or fewer.
- Every page has all seven parts, and says what starts the day after a yes and who does it. The cost names what stops, and "nobody decides" says what happens by default.
- Who decides is a person or role in the room, with a date.
- Everything left out is named, with its reason.
- Every number has a source and was checked; evidence strength is on the format's scale.
- Verdicts are quoted as recorded, with their date and confidence, on the front page too.

## Output contract

Each decision page is a call. **Baseline** is in the evidence, **trade-off** in "what it costs and what we stop", **confidence** beside the recommendation, never above the lowest of anything it rests on, a spec's own confidence in a target included, and the **check date** closes the page. Each recommendation gets a track-record row; if the room chooses otherwise, `decision-log` records that.

## Teach notes

See [teach notes](references/teach.md).

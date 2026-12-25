---
name: discovery-wayfinder
description: >-
  Charts a theme too big for one session as a map of decisions, then settles them one a session, so
  the thread is never lost between sittings. Use for "this is too big to work out in one go", "map out
  what we need to decide", "where do we even begin on this theme", "pick up the map". Do NOT use for a
  plan one sitting can settle (grill-me), a cited brief on one question (research-brief) or a Go on one
  idea (idea-to-verdict).
license: Apache-2.0
metadata:
  tier: job
  stage: discover
  station: "any"
  status: new
  tested-on: claude-opus
---

# Discovery wayfinder

## What it is

For a theme where the way is not clear yet: a new customer group, a second release, a change of business model. It speeds up the weeks when a product person holds twelve half-questions in their head and starts again at each meeting.

The one principle: **write down only the questions you can ask sharply, and call the rest fog.** A vague question dressed as a task gets worked on and settles nothing. Each settled decision clears some fog, and the next sharp question comes out of it.

It plans. It does not write the PRD, build, or do the work a decision leads to.

## The map

| Reads | Writes |
|---|---|
| The theme in the person's words; `context/strategy.md`, `signals/`, `ideas/`, `prds/`, through their adapters | `ideas/maps/<slug>/map.md`, the index: 400 words at most |
| `decisions/`, reversed first, so nothing settled is asked again | `ideas/maps/<slug>/<nn>-<slug>.md`, one a question: 200 words at most |
| An existing map, when picking one up | Settled product calls, through `decision-log` |

The shapes are in [the map format](references/map-format.md).

**Why under `ideas/`.** `decisions/` holds only calls a person has made, each with a row in the track record. An open question there would read as a decision. Map files carry no frontmatter, so `run-the-line` does not take a question for an idea.

**With a tracker as the ideas adapter,** the map can also be a parent item with one child a question. The files stay the source of truth.

## Mode

| Action | Class | Light |
|---|---|---|
| Write or change the map and its questions; run research | write-workspace-draft | Green |
| Copy the map or a question to a tracker | write-external-tool | Amber: show the items first |
| Settle a question only a person can answer | default | Amber: their words, never yours |

If the person is not there, their question stays open. Never play their side, even when the answer looks plain: the map would then record a decision nobody made.

## Workflow

**First session: chart it.**

1. **Name the destination.** One or two lines: what the person will be able to do when the map is finished, such as "write the PRD for outfitters". Ask, with a recommended answer. It fixes what is in scope, so it comes first. Done when they have agreed the words.
2. **Look across, not down.** Before writing any question, read three places that hide answers: the change table in every verdict, every held decision on the theme, and the open questions of any spec that was replaced. Then list everything that has to be settled, without settling any of it. Strike what `decisions/` already answers and list it under Decided so far; a held decision counts even if the spec it came from was replaced. Where an old spec already asks the question, link to it and keep its owner. Done when each item left has been searched for in all three places.
3. **Check there is fog.** If every question can be asked sharply now and one sitting would settle them, say so, write no map, and send it on: `grill-me` for a plan, `research-brief` for one question, `idea-to-verdict` for one idea. Done when you have named the fog or stopped.
4. **Sort.** Can you word the question sharply now, even though you cannot answer it? If so, it becomes a question file. If not, it stays in the fog as a phrase. Do not cut fog into neat pieces: that pretends you can see. Give each question a type from the format, what it waits on, and the date it is needed by. More than 12 open questions means the destination is too wide: offer to split it. Done when each item is a question, fog or out of scope.
5. **Show the map, and stop.** Write it after a yes. Start any research questions that wait on nothing. Settle nothing else today. Done when the person knows which question comes next.

**Every later session: settle one.**

6. **Read the map, not every file.** Name any question past its date. Take the question the person names, or the first open one that waits on nothing, and search `decisions/` for it once more. Each settling session is its own run, with its own date. Write today's date on it as taken, so two people do not work the same one. Done when one question is taken.
7. **Settle it by its type.** An interview follows [the interview engine](../grill-me/references/interview-engine.md), one question a turn. If the question turns out to be two, split it and settle one. If the answer comes with a condition ("yes, but we tell them first"), the condition becomes a question or it is lost. Done when the answer is in the file, quoted if a person gave it.
8. **Record it once.** A call about the product is filed through `decision-log` in this same session, and the map's line links to that file. Until the file and its track-record row exist, the question stays open. Any other answer stays in the question file, and the map links there. The map holds one line of gist, so there is never a second version to fall out of date. Done when the line is in.
9. **Redraw the edge.** Move fog that has become sharp into a new question. Close questions the answer made pointless, with the reason. Update what waits on what. Done when every open question still makes sense.
10. **Stop.** One decision a session, because the second is made tired and without the first one's consequences. Research is the exception: several can run at once, one sub-agent each, or in turn. Hand back what was settled, what it opened and the next question. When nothing is open and no fog bars the destination, name the skill that takes over.

## Definition of done

- The destination is agreed in the person's words, and no question lies outside it.
- No open question is answered in a verdict's change table, a held decision or a replaced spec.
- Every open question is sharp, has a type, a date, and says what it waits on.
- Anything not yet sharp is in the fog, not in a question file.
- One decision at most was settled this session, by the person whose decision it is, and it is filed.
- Map under 400 words, each question under 200. Every link resolves.

## Output contract

The map makes no call. Each question with a recommended answer gives its reason and what it costs. A settled product call gets its baseline, trade-off, confidence, check date and track-record row from `decision-log`.

## Teach notes

See [teach notes](references/teach.md).

---
name: factory-compass
description: >-
  The front door: reads the workspace, points a request at the single skill or brief chain
  of skills that suits it, and offers to start it. Explains the factory in two minutes. Use for "where do I
  start", "which skill for this", "what can the factory do", "I'm new to this". Do NOT use when
  the job is already named (go to that skill), for a messy request you want done (use drive),
  or to set up a workspace (use start-here).
license: Apache-2.0
metadata:
  tier: way-in
  stage: all
  station: "all"
  status: new
  tested-on: claude-opus
---

# Factory compass

## What it is

The front door. A person says what they have or what they want; the compass names the one skill, or the short chain, that fits, says what it will hand back, and offers to start it. It routes by what the person has and wants, not by the words they use. It never does the destination skill's work, because that skill carries the standard and a router that does the work skips it.

It stands in for the senior colleague you would ask "where do I even start with this?"

## The map

| Reads | Writes |
|---|---|
| Whether `.factory/config.yaml` exists, and its `teach` and `autonomy_level` | Nothing |
| The frontmatter of `ideas/` and each idea's chain, to see where work stands | |
| The installed `skills/` folders, to tell what is installed from what is coming | |
| [routing.md](references/routing.md), the routing table | |

All reads go through the files adapter.

## Mode

The compass reads and replies. It takes no action in any class of `factory/reversibility.yaml`, so nothing it does needs a light. Once a person says yes and the routed skill starts, that skill's own Mode applies.

## Workflow

1. **Read the workspace.** Check for `.factory/config.yaml`. If it exists, list the open ideas and each one's next station from frontmatter, the way run-the-line marks them. Done when you know whether a workspace exists, how many ideas are open and where each stands.
2. **Read the request as a situation.** Name what the person has (a signal, an idea, a brief, a PRD, stories, a build, a launch, a question about the factory) and what they want back (a decision, an artifact, a check, an explanation). Done when both fit in one line each.
3. **Explain, if that is the ask.** When the person asks what the factory is or says they are new, give the two-minute version from [two-minutes.md](references/two-minutes.md): the six ideas in order, one line each, shown in their own workspace where one exists. Then ask what they are working on and carry on from step 2 with the answer. Done when the six ideas are given and the person has named some work.
4. **Ask at most one question.** Ask only when two routes fit and would hand back different things. Offer both with a recommended one. Never ask what the workspace already answers, because a front door that quizzes people teaches them to skip it. Done when one route remains.
5. **Route.** Use [routing.md](references/routing.md) and name one skill, or a chain of at most three:
   - With no workspace, the route starts with start-here, because every other skill reads the workspace.
   - Prefer a workflow when one covers the situation; it calls its steps itself. Point to a job skill when the person is after that job and nothing more. Point to a step only when they want that piece by itself.
   - When the request is "what's next" on an idea, name run-the-line with the idea id and its next station.
   - When the right skill is coming, say so and give the nearest route that is installed now.
   - When nothing fits, say so plainly and name it as a gap. Do not stretch the nearest skill to cover it.
   Done when the reply names exactly one route, what it will read and what it hands back.
6. **Offer to start.** Offer the route in one line. On a yes, start the routed skill with the person's request as it was given. Done when the offer is made, or the routed skill has started.

## Definition of done

- The workspace was read before routing, and the reply reflects where the person's work stands.
- One route was named (one skill, or a chain of at most three), with one line on why it fits.
- At most one question was asked, and it was one the workspace could not answer.
- A coming skill was labelled as coming, with the nearest installed route beside it.
- A gap was named as a gap.
- The compass did none of the routed skill's work.

The compass writes no artifact, so nothing goes to verify-before-send. Its routing is tested by the routing eval instead (`evals/routing-eval.json`).

## Output contract

The compass makes no call: it routes, and the skill it routes to carries the contract.

## Teach notes

What each step does, why it matters and what to watch for: [teach.md](references/teach.md).

---
name: plan-user-sessions
description: >-
  Plans a round of sessions where real people try a prototype or build, then reads what they did against a line set beforehand. Use for "I'm showing this to five customers next week", "write me a session script", "what did we learn from those sessions". Do NOT use for invented users (user-panel-review, persona-uat), to log loose feedback (feedback-to-idea) or to build the prototype (prd-to-prototype).
license: Apache-2.0
metadata:
  tier: job
  stage: verify
  station: "any"
  status: in-progress
  tested-on: claude-opus
---

# Plan user sessions

## What it is

The one principle: **write the line that would change your mind before the first session.** Afterwards, every result looks like a yes.

## The map

Reads the PRD's stage tests and the prototype. Writes a plan, then a results file in `signals/`, through the docs adapter.

## Mode

Green: the plan and the reading (write-workspace-draft). Red: inviting anyone (publish-or-send). A person runs every session; never write one up that did not happen.

## Workflow

1. **Name the question and the line**: what we believe, and the count that would stop us. Done when both are dated before the first session.
2. **Pick five people** who have the problem, one of whom is likely to struggle. Done when each has a reason.
3. **Write three tasks at most**, as goals in the person's words, never naming a button. Say what the facilitator may answer. Done when none gives away the way to do it.
4. **After the sessions, record what each did**, then what they said, one row a person. Done when no row holds an opinion of ours.
5. **Read it against the line.** Give the count, then what surprised us, then what five people cannot tell us. Done when the line is met or missed.
6. **Get it graded.** Hand the plan, and later the reading, to `verify-before-send`, in a session that has not seen your notes. Done when it passes.

## Definition of done

The plan is one page. The line is older than the first session. Counts come before quotes, and people are named by role.

## Output contract

The reading carries the baseline, the trade-off, a confidence no higher than medium from five people, and a check date.

## Teach notes

See [teach notes](references/teach.md).

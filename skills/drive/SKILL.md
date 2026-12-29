---
name: drive
description: >-
  Turns a rambling or dictated request into a short contract (goal, scope, done criteria,
  constraints, what waits for you), plays it back for a yes, then does the work with the right
  skills, checks it and hands back the result. Use for "just sort it", "take this and run with
  it", "here's a voice note", "/drive". Do NOT use when one skill owns the job (use it, or ask
  factory-compass) or to move an idea down the line (use run-the-line).
license: Apache-2.0
metadata:
  tier: way-in
  stage: all
  station: "any"
  status: new
  tested-on: claude-opus
---

# Drive

## What it is

Takes a request the way it came out: dictated, out of order, half problem and half solution. Finds what the person wants to be true, writes it as a short contract, plays it back for a yes, then does the work with the factory's skills and hands back the finished result. It hands back the result, not advice about the result, because a person who rambled wanted the thing done, not a tidier version of their request.

It never comments on the spelling, grammar or shape of the message. The ramble is raw material, and remarking on it makes the person the topic instead of the work.

It speeds up the voice note to a trusted colleague, who reads it back as a brief and then goes and does it.

## The map

| Reads | Writes |
|---|---|
| The person's words, in full | What the skills it calls write, through their own adapters |
| `.factory/config.yaml`, `context/`, `signals/` and artifact frontmatter | Workspace drafts it makes itself when no skill fits, through the files adapter |
| The routing table in factory-compass, to pick skills | The contract and the hand-back, in the reply |

## Mode

- **Runs alone (Green):** `write-workspace-draft`, by itself or through the skills it calls.
- **Waits for a person (Amber):** `amend-approved-artifact` and `write-external-tool`. Stage the exact change and wait.
- **Stops and asks (Red):** `publish-or-send`, `delete` and `spend-money`. Prepare everything short of the action itself (the drafted message, the list of files to remove), then stop and ask.
- A yes to the contract is not a yes to any Amber or Red action in it, because agreeing to a goal is not the same as seeing the exact change. Ask again at the action, unless the person has already approved that exact action.

## Workflow

1. **Read for the point.** Pull out the outcome (the state of things once the work is finished), the problem behind it, the audience, the deliverable, the constraints and what would show it is finished. Keep apart what they want, why, and how they suggested doing it: the suggested how is one option, not a requirement. Where a clearly better method exists, take it and say so in one sentence. Done when you can state the outcome in one sentence.
2. **Find the context yourself.** Before any question, re-read the message, then the workspace: `context/`, `signals/` and the artifacts the request points at. Resolve loose references ("the PRD", "last week's notes") to the likeliest file by name and date, and say which you picked. Ask only what would change the result and cannot be found, or a call that is the person's to make. Done when every gap is filled, assumed (low risk, reversible and stated), or held as the one question.
3. **Write the contract.** Five parts: goal, scope (in and out), done when, constraints, and what waits for you (every Amber or Red action you can foresee). Take the done-when lines from [completion-criteria.md](references/completion-criteria.md) for each deliverable type. Add the plan: which skills, in which order, from the factory-compass routing table, and the working mode from [contract.md](references/contract.md). In planned mode, write each step as `step → verify: check`, so a wrong turn shows at the step that took it and not at the end. Done when every part has at least one concrete line.
4. **Play it back for a yes.** Show the contract in 10 lines or fewer, with the one question if there is one. For a small, obvious task, one line will do. Wait for a yes. Treat a correction as a new version and play back only what changed. Done when the person has said yes.
5. **Do the work.** Run each skill in the plan. When a step is a station on an idea, go through run-the-line, so the gate and the run record apply. When no skill fits, do the work yourself inside the workspace. At every Amber or Red action, stage the exact change and stop for it. In planned mode, start a step only when the one before has passed its check. Touch only what the contract needs: each edit must lead back to a line in it, because someone has to find and review every edit they did not ask for. When something nearby looks wrong, leave it and note it for the hand-back. Done when every deliverable exists, or is staged and waiting for a named yes.
6. **Verify.** Check each output against every done-when line, the strongest way available: recompute totals, open cited sources, read the file back for gaps and contradictions, confirm an action happened. Go through your own edits and undo any that lead back to no line of the contract. Then hand each output to verify-before-send as a separate pass that sees only the output, the done-when lines, this skill's Definition of done and the sources. Fix what fails and re-check, at most three passes unless a named check still fails. Done when every line passes, or the fail that remains is named.
7. **Hand back.** Reply in the shape in [contract.md](references/contract.md): completed, outputs (paths), verified (how), noticed and left alone, waiting for you, limits. End there, with no offer of more help, because the work should read as finished. Done when the person can act on the hand-back without asking anything.

## Definition of done

- The contract was played back and the person said yes before any work began.
- Every deliverable in scope exists at a path given in the hand-back, or is staged with its exact change.
- Every done-when line was checked, and the hand-back says how.
- No Amber or Red action ran without a yes to that exact action.
- Every edit leads back to a line in the contract; anything else that looked wrong is reported, not changed.
- Assumptions that shaped the result are stated; nothing was invented to fill a gap.
- The reply never remarks on how the request was written.
- verify-before-send graded each output, and the grade is in the hand-back.

## Output contract

Drive makes no call of its own; the skills it runs carry the contract for theirs. When the hand-back itself recommends something (a better method, a choice between options), that recommendation carries baseline, trade-off, confidence and check date, and adds a row to `record/track-record.md`.

## Teach notes

What each step does, why it matters and what to watch for: [teach.md](references/teach.md).

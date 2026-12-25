---
name: write-skill
description: >-
  Writes a new skill for this factory to its standard: asks first whether it should exist, then drafts it, tries it on a real task and checks it. For contributors. Use for "make a skill that does X", "turn this way of working into a skill", "add a skill to the factory", "I keep repeating this prompt". Do NOT use to find an existing skill (factory-compass), to fix a wrong output (log-correction) or for an industry starter (build-vertical).
license: Apache-2.0
metadata:
  tier: job
  stage: all
  station: "any"
  status: new
  tested-on: claude-opus
---

# Write a skill

## What it is

The way a repeated piece of work becomes a skill other people can use. It speeds up a contributor's first pull request.

The one principle: **the best new skill is often a better old one.** Every skill added makes the right one harder to find, so a new one has to earn its place before anyone drafts it.

The rules for a finished skill live in [the skill standard](../../standards/skill-standard.md). Read it in full at step 4. This skill is the order of work, not a second copy of the rules.

## The map

| Reads | Writes |
|---|---|
| [The skill standard](../../standards/skill-standard.md), [house style](../../standards/house-style.md), [the output contract](../../standards/output-contract.md) | `skills/<name>/SKILL.md` and its `references/`; a script only where a check must give the same answer every time |
| Every description in `skills/`, and [the routing table](../factory-compass/references/routing.md) | Its requests in `evals/routing-eval.json`, its row in the routing table, a `CHANGELOG.md` line |
| A real example of the work, done by hand | The run record of its trial, with the grade |

If the factory folder is read-only, as it is in some installs, write the skill in the person's own workspace and tell them where to move it.

## Mode

- **Green, write-workspace-draft:** the draft, its trial and its eval requests, on a branch.
- **Amber, amend-approved-artifact:** changing a skill that is already in use. Show the lines before and after.
- **Red, publish-or-send:** opening the pull request. A person does it.

## Workflow

1. **Ask whether it should exist.** Get four answers: the job in one sentence, who has it, and the last three times it was done, with dates. "About monthly" is a feeling; dates are the answer. A gap in a skill that exists needs no three dates. Read every skill's description, then the full SKILL.md of the nearest two. Rule by [the test of need](references/need-and-trial.md): improve an old skill, write a new one, or neither. Done when the ruling is written, with the nearest skill named, the lines in it that already touch this job, and what it lacks.
2. **Write the requests before the skill.** Three things a person would really say that should reach it, and three that sound close and should go elsewhere, each with the skill it belongs to. Use the person's words, not the skill's. If you cannot write the second three, you do not know its edges yet. Done when all six are written.
3. **Find the one principle.** The sentence that explains why this skill's output is better than a plain request to an agent. Test it: name a rule in the skill that exists only because of it. Done when a person who does this work agrees with it.
4. **Show the outline.** Name, tier, station, what it reads and writes, the steps in a few words each, the size limit on its output, and which skill it hands on to. Go on when the person agrees; until then any draft stays out of `skills/`, because every agent reads that folder.
5. **Draft it to the standard.** Take the shape from a finished neighbour: `research-brief` for one that writes a document, `risk-register` for one with a script. Start from how the work was done by hand, and keep only the steps that changed the result. Done when every step has an end that can be checked.
6. **Run the checks.** `node scripts/check.mjs skills voice`. Run it on the finished folder, teach notes included, and again after any change; record what it said, word for word. It reads only `skills/`, so check a draft kept elsewhere in a copy of the factory, with the draft in that copy's `skills/`. Then take out each sentence in turn and ask whether an agent would act differently without it. Done when the checks pass and nothing idle is left.
7. **Try it on a real task.** The person's own, or a question from `examples/waypoint/`. Follow the draft as written, even where you know better, because the next agent will only have the page. Write down each slip. Done when the draft and its output are both saved where a grader can open them, with a list of slips.
8. **Put each slip into the skill.** One line that would have stopped it, with its reason, at the step where it happened. If a slip came from the task and not the skill, leave the skill alone. Done when each slip has a line or a reason for none.
9. **Test the name and the routing.** Three fresh readers see the name alone, and two must describe the job. Add the six requests to the routing eval and run it as [the evals guide](../../evals/README.md) says. Done when both pass; if one fails, change the name or the description, never the test.
10. **Get a separate grade.** Hand the trial's output to `verify-before-send`, in a session that has not seen the draft. Fix what it finds. Done when it passes.
11. **Hand over.** Give the person the branch, the grade, the slips and what is still unproven. They open the pull request.

Readers, judges and the grader are separate sub-agents. Without sub-agents, list steps 9 and 10 as not done, with what to run. Never mark your own.

## Definition of done

- The ruling names the nearest skill and why improving it was not enough.
- It meets the definition of done in the skill standard.
- SKILL.md is as short as the job allows: 110 lines is a good ceiling, and 150 is the hard one.
- Its output has a size limit.
- It was tried once on a real task, and the skill changed because of it, or the record says why not.
- Name test, routing eval and grade are each passed, or listed as not done.

## Output contract

The call is whether the skill should exist. The ruling carries the **baseline** (how the work is done today and what the nearest skill covers), the **trade-off** (one more skill to choose between), a **confidence** band, and a **check date** 90 days on, when we read how often it was used and whether requests for it still go elsewhere. The row goes in the track record of the workspace where it was tried.

## Teach notes

See [teach notes](references/teach.md).

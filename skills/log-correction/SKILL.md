---
name: log-correction
description: >-
  Turns what a person fixed in a skill's output into a correction line for that skill, checks whether it
  was seen before and, on a second sighting, drafts the check that stops a third. Changes nothing without
  a yes. Use for "that output was wrong, here's the fix", "log this correction", "the skill got it
  wrong", "report this skill". Do NOT use to grade an output (verify-before-send) or for the weekly sweep
  of corrections (check-factory).
license: Apache-2.0
metadata:
  tier: job
  stage: all
  station: "any"
  status: new
  tested-on: claude-opus
---

# Log a correction

## What it is

The memory for mistakes. When a person changes a skill's output by hand, this skill writes down what was wrong and what it became, against the skill that made it, so nobody retypes the fix and the factory's rule can work: **seen once, it is logged; seen twice, it becomes a check in the skill.** The principle: **draft everything, change nothing until the person says yes**, because a correction changes the factory itself, and the person is the only one who knows whether their fix is a rule for everyone or a matter of taste.

It speeds up the retro note nobody writes ("the stories tool keeps getting the sizes wrong"), and turns the bug report a busy person never files into one they can send in a minute without pasting private work.

## The map

| | What | Through |
|---|---|---|
| Reads | The session or run: `factory/runs/<run>/input.md`, `outputs.md`, `grader.md`, `pending-changes.md`; the output before and after the person's edit (its change log, or the file's history) | files |
| Reads | The skill that made it: its `SKILL.md`, `references/` and `references/corrections.md` in the person's install; `standards/` | files |
| Writes | `correction.md` in the run folder: the gathered facts and every draft | files |
| Writes | One line in `skills/<skill>/references/corrections.md` in the person's install, and on a second sighting the check in that skill, each after a yes | files |
| Writes | `issue-draft.md` in the run folder, when the person wants to tell the factory | files |

## Mode

| Action | Class | Light |
|---|---|---|
| Gather, sort and draft in `correction.md` and `issue-draft.md` | write-workspace-draft | Green |
| Append the line to a skill's `corrections.md` in the install | the default class: it changes the factory, outside the workspace | Amber: show the exact line and where it goes, and wait |
| Write a check into a skill's workflow or definition of done | amend-approved-artifact | Amber: show the before and after, and wait for a yes to that change alone |
| Post the issue to the factory's public tracker | publish-or-send | Red: the person posts it |

A yes covers only what the person has seen. A yes given in advance, or "yes once it's tidied", approves nothing until they have seen the tidied version.

## Workflow

1. **Gather what happened.** From the session or the run, write in `correction.md`: which skill ran and the run id; what was asked, in the person's words; what the skill produced, the wrong part quoted word for word; what the person changed it to, quoted; the date. Find the before and after yourself from the run and the artifact; ask the person only for what no file holds. Done when all five facts are in the draft, each with where it came from.
2. **Find the rule and sort it.** Say what the skill should have done and cite the rule that says so: file and line in the skill, its references or `standards/`. Where no file holds the rule, quote the person and say it is their own. Then sort it, by [correction-line.md](references/correction-line.md): a **slip** (the skill broke a rule it carries), a **gap** (no rule or step covers it), or a **preference** (the person's taste, not a rule for everyone). Done when the rule is cited or quoted, and the sort is written with its reason.
3. **Trace an escaped gap.** If the wrong thing surfaced late (a bug in testing or after release) and began in a story or PRD, log it also against the check that should have caught it, by gap kind (the five gap lenses grill-me walks, or a customer's meaning: see the reference). Done when the gap kind and the check it escaped are named, or the step says it does not apply.
4. **Look for a match.** Read the skill's `corrections.md` in the install. Two lines match when they are about one skill and mean one thing, even if the wording differs. First sighting: draft the line, and no check unless the owner asks for one now. Second sighting: draft the check too, its exact text and where it goes (a workflow step or a definition of done bullet), as a before and after of that part of the skill, and draft the line that names it. Three escaped gaps of one kind at the same check: draft a new check there. Preferences never count towards a check. Done when the line, and any check due, are drafted.
5. **Show and ask.** Put each draft to the person, one question each: the line and the file it goes in; the check as before and after. Record each answer word for word in `correction.md`. Done when every draft has a yes, a no or a change, and a change has been shown again.
6. **Write what was approved.** Append the line at the end of the skill's log, starting the file with the header in correction-line.md if it does not exist. Write a check only after its own yes, and add "Check:" with its place to each line it pays off, as check-factory expects. Add one line to the run's `outputs.md` naming the correction and where it went. Done when every file matches what the person saw, word for word.
7. **Offer the public issue.** If the person wants the factory to hear about it, draft `issue-draft.md` in the fields of the "A skill got it wrong" form, scrubbed as correction-line.md, "Scrubbing", sets out. Show the draft and the list of what was taken out. Send it to verify-before-send as a separate pass, because it is about to leave the workspace. Posting is Red: the person posts it. Done when the draft, the scrub list and the grade exist, or the person said no.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- `correction.md` holds the skill, the run, the ask in the person's words, the wrong part and the fix quoted, and the date, each with its source.
- The rule is cited by file and line, or quoted as the person's own; the sort (slip, gap or preference) carries its reason.
- An escaped gap names its gap kind and the check it escaped.
- The skill's log was searched by meaning; a second sighting has a drafted check with its exact text and place.
- Nothing was written outside the run folder without a yes to exactly what was written; the written line and check match what was shown.
- Any issue draft follows the form, holds no private work, lists what was scrubbed, and was graded before the person posts it.

## Output contract

Makes no call: a correction is a record of what a person changed, and a drafted check is a change to a skill that waits for a yes. check-factory reads the log and judges whether checks hold.

## Teach notes

What each step does, why it matters and what a strong product person watches for: [teach.md](references/teach.md).

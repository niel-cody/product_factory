---
name: decision-log
description: >-
  Keeps the decision record: reads what was decided (reversed first) before a call, writes one file
  per decision, and on a reversal marks the old file and lists everything that cites it. Use for "record
  this decision", "what have we already decided about this", "we're reversing DEC-004", "log that we
  changed our mind". Do NOT use to reach a decision by panel (convene-council) or questioning
  (grill-me), or for the weekly read-back (check-factory).
license: Apache-2.0
metadata:
  tier: job
  stage: all
  station: "all"
  status: new
  tested-on: claude-opus
---

# Decision log

## What it is

The keeper of `decisions/`. It writes a decision down once, in one place, and makes everything else point at that place. The principle: **one home per decision; write the home first, then follow every line that cites it.** A decision copied into five documents becomes five decisions the day it changes, and nobody can say which one holds.

It speeds up the moment after a meeting when someone asks "did we write that down?", and the harder moment months later when someone asks "didn't we already decide this?". convene-council, grill-me and idea-to-verdict reach decisions; this skill holds them, and they write their decision files to the same shapes it points to.

## The map

| | What | Through |
|---|---|---|
| Reads | `decisions/`, reversed and superseded first; every PRD's Decisions section and change log; `record/track-record.md` | files; the docs adapter for PRDs |
| Reads | Every artifact that cites a decision's id: ideas, PRDs, grill records, models, designs, reviews, stories, test bases | the adapter that holds each |
| Writes | `decisions/DEC-n-<slug>.md` in the shapes named in [decision-home.md](references/decision-home.md) | the docs adapter, files by default |
| Writes | `impact.md` and, for approved artifacts, `pending-changes.md` in the run folder | files |
| Writes | Rows and outcomes in `record/track-record.md` | files |

## Mode

| Action | Class | Light |
|---|---|---|
| Read the log; draft a new decision file; mark a draft or in-review decision superseded; write `impact.md`; add a track-record row | write-workspace-draft | Green |
| Mark an approved decision reversed or superseded; change any approved artifact that cites it | amend-approved-artifact | Amber: show each change as before and after and wait; a yes covers only the change the person has seen, and a yes given in advance or on a condition approves nothing until they have seen it |
| Write a decision through an adapter other than files | write-external-tool | Amber |
| Share the log outside the workspace | publish-or-send | Red |

The skill never makes the decision and never names an agent as the one who decided. It writes what a person decided, in their words.

## Workflow

1. **Pick the mode.** Record a new decision; reverse or supersede one; split one into two; or read back the log. Name the decision in one sentence and its owner. Done when the mode, the sentence and the owner are confirmed.
2. **Read the log before deciding.** Follow "Reading before a call" in [decision-home.md](references/decision-home.md): every decision file, PRD Decisions entry and change log line on the same question, reversed and superseded first, then held. If the new call contradicts a held decision, stop and ask: does it supersede that one, or is it not a new call after all? In read-back mode, show the list in the order there, with every open row whose check date has passed, and stop. Done when the related decisions are listed with their status, or the list says none.
3. **Find the home.** Decide where this decision lives, by the table in decision-home.md: a council's decision in convene-council's record shape; a PRD decision in the PRD's Decisions section, made by grill-me or write-prd; any other, and every root decision, in the root decision shape grill-me sets. Never write a rival shape. Done when the home and its shape are named.
4. **Write the home first.** Show the outline, then draft: context in labelled lines, every option considered with what it gives up (the ones turned down included), the choice in the person's own words, quoted and labelled with their name and the date, who decided and when, a confidence no surer than any decision or open question it rests on, with every one named and no reason that a pending change will end, a check date with what will be read, a status line, links both ways, and the first change log line. Done when the person has read the draft and their yes is quoted in it. A sub-agent that cannot reach the person leaves the draft marked as waiting for them, and says so.
5. **Reverse, supersede or split** (those modes only). Follow [change-and-impact.md](references/change-and-impact.md): write the new home first, then mark the earlier file with its new status, a note under its title and a link to the new file, and leave the rest of it as decided. Done when both files link each other and the earlier one reads as it did, plus the note.
6. **Build the impact list.** Search the workspace for every id the decision carries (`DEC-n`, its change ids `DEC-n-C<k>`, the `PRD-n D<k>` entries it sits behind). Also search for lines that wait on the question the decision answers, though they cite none of its ids (a Next step waiting on the owner, an open question it settles). List each such line in `impact.md`: file, line, what it says now, what it should say, the artifact's status, the class and the skill that owns it. Leave run folders out, because they record what was known on the day. Done when every citation is listed, or the list says none and where you searched.
7. **Propose each change.** A draft artifact: show the change and its change log line, then make it (Green). An approved artifact: put the before and after in `pending-changes.md`, ask the person, and hand each yes to the owning skill to make (write-prd or grill-me for a PRD, prd-to-stories for a story). Never apply one on your own. An owner's replacement text goes in word for word; a placeholder in it is set only as the owner's words say, or the line goes back to the owner. Any other edit outside the run folder, a track-record note or a line a change makes untrue included, is shown the same way before it is made, unless it is a draft this skill owns. Done when every item in the impact list is made, waiting with its owner named, or declined by the person.
8. **Write the track record.** A new decision adds a row with outcome `open`, unless a calling skill writes its own row, so a decision is counted once. A reversal sets the earlier row's outcome to `reversed`, and a supersede to `superseded`, each with the person's one-line lesson and the run in the note; the call, confidence and check date stay as called. Done when every row the change touches is written.
9. **Hand over.** Run `node skills/decision-log/scripts/check-impact.mjs <workspace> <run>/impact.md --words "<phrases>"`, the phrases being the states the change ends (such as "awaiting sign-off", "unsigned"), and fix until it is clean. It reads Markdown files only, so search screens and code by hand. Rerun the id search once every approved change is applied, so the notes name every citation, and cite a line in a file with uncommitted edits from elsewhere by its words, not its number. List unlabelled lines (`node scripts/check-workspace.mjs <workspace> --unlabelled <file>`), audit every evidence label against its file and log changes in `audit.md` (`standards/output-contract.md`). Send the decision file and `impact.md` to verify-before-send as a separate pass. Done when the grade is written and every waiting change has an owner.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- The log was read first, reversed and superseded decisions first, and every related decision is named; a contradiction with a held decision was put to the person.
- The decision has one home, in a shape that already exists; everything else points at it by id and restates nothing but its one-line call.
- The home holds context, options with what each gives up, the choice in the person's quoted words, who decided (a person) and when, confidence, a check date with what is read, a status line, links both ways and a change log.
- No confidence is above that of a decision or open question the call rests on.
- On reverse, supersede or split: the new home was written first; the earlier file keeps its body as decided, with its new status, a note under the title and a link to the new file.
- Every citation is in `impact.md`; no approved artifact was changed without the person seeing the before and after and saying yes.
- The track record holds one row per decision; a reversed or superseded row carries the outcome and the person's lesson.
- Then hand the file and the impact list to verify-before-send.

## Output contract

Each decision file carries all four parts in its Output contract table: **baseline** (what held before this decision, with the source), **trade-off** (what the choice gives up, named), **confidence** (band and number, and what would move it) and **check date** (when it is read back, and what is read). Each new decision writes one row to `record/track-record.md` with outcome `open`. The impact list and read-back make no call.

## Teach notes

What each step does, why it matters and what a strong product person watches for: [teach.md](references/teach.md).

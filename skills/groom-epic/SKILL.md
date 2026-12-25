---
name: groom-epic
description: >-
  Rewrites an epic (a parent item in a tracker, or a release in files) so someone new can read it top to
  bottom: what, why, who for, what done means, and the decisions that shaped it. Use for "tidy this
  epic", "this parent ticket is a mess", "write a definition of done for the release", "give this epic a
  better title". Do NOT use to write the spec (write-prd), cut or groom stories (prd-to-stories) or
  record a decision (decision-log).
license: Apache-2.0
metadata:
  tier: job
  stage: deliver
  station: "9"
  status: new
  tested-on: claude-opus
---

# Groom epic

## What it is

A parent item collects paste, updates and struck-out plans until only its author can follow it. This skill turns it into one short page and keeps the old words underneath. It speeds up backlog grooming, and the first morning of anyone who joins the work.

The one principle: **the page says what is true now, and the history says how it got there.** A reader who has to work out which paragraph is current will ask someone instead.

## The map

| Reads | Writes |
|---|---|
| The item, its fields, comments and children, through the ideas adapter | The item's title and description, through the ideas adapter |
| In files: `stories/REL-001-epic.md` (the release's own number) if it exists, and the stories that link the release's PRD | In files: `stories/REL-001-epic.md`, `type: release`, beside the build brief |
| The PRD, `decisions/` and the signals it rests on | `before-after.md` in the run folder: the old text, the new text or a link to it, the titles offered, the owner's yes, and the hand-back |

The five parts, their limits and a worked line of each are in [the epic format](references/epic-format.md).

## Mode

| Action | Class | Light |
|---|---|---|
| Draft the new text and title in the run folder | write-workspace-draft | Green |
| Change a description or title in a tracker | write-external-tool | Amber |
| Change an epic file a person has approved | amend-approved-artifact | Amber |
| Move, close or unlink a child; swap an attached spec | not done here | Named in the hand-back for the owner |

Amber here means the whole text before and after, then a wait. A yes covers only the text shown. If the item has changed since you read it, show it again.

## Workflow

1. **Read the item as a stranger would.** Description, comments, fields, children and links. Note which fields the tool already shows. Done when you can say what a new reader would get wrong.
2. **Find what is true now.** Read the current PRD, the decisions and the signals. Where the item and the PRD disagree, the approved PRD holds. Where nothing settles it, ask the owner one question; do not pick. Done when every claim in the old text is current, old or in question.
3. **Show the outline.** The five parts, a line on each, and what goes to history. Done when it is shown.
4. **Write the five parts** to [the format](references/epic-format.md), 250 words at most without the history. Every figure keeps its source beside it. Done when a reader needs no other page to say what this is and when it is finished.
5. **Test the definition of done.** Four to seven outcomes, each something a named person could check. Tick one only where you can point at the evidence, and put the link beside the tick. A closed story shows that work ended, not that the outcome arrived. A tick in the old text with no evidence loses it, and the hand-back says so. Done when every tick has a link.
6. **Move the old text to history, word for word.** Collapsed, dated, at the bottom, the old title and its mistakes included. Compare it with the original by script or `diff`, not by eye. Done when nothing differs.
7. **Propose a title.** What it gives, and for what outcome, in 65 characters or fewer. Two or three choices, one recommended. No project code, team name or release number: fields hold those. Done when each is counted.
8. **Look at the children and links.** Flag, and do not fix: a child that serves none of the outcomes, an outcome no child serves, work priced or promised that no child holds, a missing link, a replaced spec still attached. Done when every child is matched to an outcome or flagged.
9. **Show before and after, and wait.** Then write exactly what was agreed and read it back. Done when the live item matches the agreed text.
10. **Hand back.** Save it in `before-after.md` and say it: ticks removed and why, the flags, questions for the owner, and a drafted reply to anyone whose comment the new text answers. Done when every flag from steps 5 and 8 is there.

For several epics, run one sub-agent each for steps 1 to 8, or take them in turn, and show them to the owner one at a time.

## Definition of done

- Five parts, in order, 250 words or fewer above the history.
- Nothing the tool's fields already show: status, dates, owner, sprint, or a list of children.
- Four to seven outcomes. None is a story's acceptance criterion; every tick links to evidence.
- Decisions run newest first, one line each, and each changed the scope, the shape or the date.
- The history matches the old text exactly.
- The owner saw before and after, and their yes is quoted in `before-after.md`, with the hand-back.

## Output contract

This skill makes no call about the product: it restates calls made elsewhere and links to them. The title is a proposal the owner picks from. Flags on children are questions, each with its reason. No track-record row.

## Teach notes

See [teach notes](references/teach.md).

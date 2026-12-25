# Changing a decision and following its citations

How to reverse, supersede or split a decision, how to mark the earlier file, and how to build and work the impact list. The rule underneath: **write the new home first, then follow every line that cites the old one.**

## Three kinds of change

| Kind | When | Example |
|---|---|---|
| Supersede | A later decision answers the same question differently, or narrows it | Waypoint's PRD-002 D25 superseded D24: a traveller who pays after a close reads only that the date has closed, where the words hinted at the guide's calendar |
| Reverse | The person decides the call was wrong and undoes it. The new file records what replaces it, even when that is "do nothing" | Waypoint's PRD-002 D11 reversed D6: a new or moved departure waits for the next read, because checking it at once had been agreed before anyone priced it |
| Split | One decision turns out to hold two calls that now need different answers | Each new file links the old one; the old one is superseded by both |

## The new file

- Written first, in the home and shape [decision-home.md](decision-home.md) names.
- Its Decision section says what it supersedes or reverses, with the earlier file's path, and carries every part of the earlier decision that still holds, so a reader needs only the new file. Waypoint's DEC-014, from its first spec, shows the shape: "It supersedes ... and carries the rest of it unchanged".
- It links the earlier file in `links`, and its confidence is no higher than any decision it still rests on.

## The earlier file

Change only these, and leave the rest of the body as it was decided, because the record of what was known that day is the lesson:

- Frontmatter: `status: superseded`, the new id added to `links`, `updated` set to today.
- A note directly under the title: "Superseded (or Reversed) on <date> by `<path>`. <One line: what changed and why.> This file stays as decided on <date>."
- The body's status line, or a council record's sign-off block: `superseded by DEC-n` or `reversed by DEC-n`.
- A change log line, newest first, naming the run.

If the earlier file is approved, these edits are Amber: show them before and after, with the new file, and wait for the person's yes. DEC-010, also from the first spec, is the worked case, including the change log line that explains why an amendment made in place was taken out again.

## The impact list

Search the workspace for each id the decision carries: `DEC-n`, its change ids `DEC-n-C<k>`, and the `PRD-n D<k>` entries it sits behind. Search too for the call's key phrase, to find restatements with no id. Leave out:

- `factory/runs/`: run folders record what was known on the day and are never rewritten.
- Earlier grill sessions and change log lines: they are history. A new session or a new change log line records the change.
- `record/track-record.md`: step 8 of the workflow handles it, by the output contract's rules.

Write `impact.md` in the run folder, with `run` frontmatter and the id suffix `-impact`. The rows below show the shape, drawn from Waypoint's DEC-058, which put solo guides first and replaced PRD-001 with PRD-002:

| # | File | Line or section | Says now | Should say | Status | Class | Owner skill | State |
|---|---|---|---|---|---|---|---|---|
| 1 | `prds/PRD-001-guide-calendar-sync.md` | Frontmatter and title | `status: approved` | `status: superseded`, linked to PRD-002 and DEC-058, with a note under the title | approved | amend-approved-artifact | write-prd | waiting: Sam Rivera |
| 2 | `decisions/DEC-002-guide-calendar-sync-verdict.md` | `links` | no DEC-058 | DEC-058 added, with a change log line | approved | amend-approved-artifact | convene-council | waiting: Sam Rivera |
| 3 | `ideas/IDEA-002-guide-calendar-sync.md` | `links` | no DEC-058 | DEC-058 added | draft | write-workspace-draft | feedback-to-idea | made |

Include every decision whose `links` name the changed one: a decision resting on a reversed call may need its own change, and its confidence may need lowering. Put each such decision to its owner as a question, never change its call yourself.

## Working the list

- **Draft or in-review artifact:** show the change and its change log line, then make it. Green.
- **Approved artifact:** write the before and after in `pending-changes.md` in the run folder, opening "Nothing below is applied. Answer each change with yes, no or a change. A yes covers only the change as shown." Record each answer word for word. Hand each yes to the skill that owns the artifact, which makes the change by its own rules (a PRD appends, never inserts, and adds a change log line).
- **A reversed rule in an approved spec** goes in when the product follows it, because a spec that runs ahead contradicts both the product and the stories built from it. Until then the spec carries the open question and a link to the decision, and the changes wait together in `pending-changes.md`.
- **External tool:** the same, and the write itself is Amber.
- A change the person declines stays in `impact.md` as declined, with their reason, because a citation left pointing at an old call is a known gap, not a forgotten one.

## The track record

- The new decision adds its row with outcome `open`.
- The earlier row's outcome becomes `superseded` or `reversed`. Its call, confidence and check date stay as called. Its note names the run and the new id.
- For a reversal, the note also carries the lesson, in the person's words or drafted for their yes: what we believed, what happened, and what we would check sooner next time. Reversals are read back first, so this line is the one most likely to be read.

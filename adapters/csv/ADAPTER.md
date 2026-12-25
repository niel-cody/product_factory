# The csv adapter

The default for metrics. A person exports a file from whatever tool holds the numbers and saves it in the workspace, and skills read it from there. Every figure in a review then traces to a file anyone can open. No account or network is needed.

Set it in `.factory/config.yaml` as `metrics: csv`. It only reads. It never writes an export, a figure or a change to a file. The review itself is a `metric` artifact in `record/`, written through the docs adapter.

## What it expects

A workspace laid out as `skills/start-here/references/workspace.md` describes, with exports in `record/metrics/`. No MCP server or CLI. Node is useful for counting, not required.

## The two files

Each export is a CSV with a short note beside it, under the same name:

| File | Name | Example |
|---|---|---|
| The export | `<what>-<from>-to-<to>.csv` | `pilot-bookings-2027-05-12-to-2027-06-22.csv` |
| Its note | the same, ending `.note.md` | `pilot-bookings-2027-05-12-to-2027-06-22.note.md` |

`<what>` is two to four plain words, in lowercase with hyphens. The dates are the first and last day in the file, both included.

**The export:** UTF-8, commas, one header row, one kind of row. Dates are `YYYY-MM-DD`. Numbers are plain: `1240`, not `1,240` or `£1,240`; put the unit in the column name, as in `refunds_gbp`.

**The note** answers seven questions, a line each:

```markdown
- One row is: one booking
- Window: 2027-05-12 to 2027-06-22, both days included
- Time zone: Europe/London
- Exported by: Sam Rivera, on 2027-06-24
- From: the bookings report, filter "pilot guides"
- Left out: test accounts (3) and cancelled holds
- Columns that need explaining: `cause` is the tag support sets on the ticket
```

The person who made the export answers. A skill may ask the questions and save their answers as the note. It never guesses one, because a wrong time zone or filter changes the result without anyone seeing. The note is not an artifact on the line, so it has no frontmatter.

## Never edit a saved export

A figure that cites a file must be able to find the same numbers there later. To correct or extend one, save a new export with `-v2` at the end of its name, and say in its note what it replaces and why. Keep the old file. Do not sort, clean or remove rows by hand: leave rows out when counting, and say so in the review.

## Personal details

An export holds ids and counts. It does not hold names, email addresses, phone numbers or free text people typed, because a workspace is often shared and kept in git. If a file has them, stop before copying anything out of it, tell the person which columns, and ask for an export without them.

## The six verbs

| Verb | How |
|---|---|
| **find** | List `record/metrics/`. Match on what the name says, then on its dates. With several versions, take the highest `-v` |
| **read** | Read the note first, then the header, then count. Where Node is installed, use `skills/metrics-review/scripts/read-export.mjs`; otherwise count by hand and show the working |
| **create** | Not done by this adapter. Tell the person what to export: what one row is, the columns, the window and the file name to save it under |
| **update** | Never. A correction is a new file |
| **link** | Cite the file from the artifact that uses it: `[E: record/metrics/<file>.csv]`, with the path listed in `sources`. The export itself holds no links |
| **comment** | Not in the export. Put a remark about the data in the review, under Data notes |

## Frontmatter

| Field on the `metric` artifact | Comes from |
|---|---|
| `sources` | The path of every export cited |
| `links` | The PRD whose metrics are read, the release and the last review |
| `station` | `measure` |

## Classes and lights

| Action | Class | Light |
|---|---|---|
| Read an export | none | runs alone |
| Save the note from the person's answers | write-workspace-draft | Green |
| Send an export outside the workspace | publish-or-send | Red |
| Delete an export | delete | Red: keep it, even when a later version replaces it |

## When something is missing

- **No export for a metric:** say what to export and who can do it. Until it arrives, the metric reads "cannot be measured".
- **No note:** ask the seven questions. A figure from a file with no note may be shown, marked as unchecked, but gives no hit or miss.
- **An older file with a plain name and no dates:** leave the name alone, because other files cite it. Add a note beside it.
- **A summary with one row for each measure, not raw rows:** usable, but it can only be read and not recounted. Say so in the review.
- **No `record/metrics/` folder:** create it.
- **Another metrics adapter is set but its tool cannot be reached:** ask for an export and work from here, and say so.
- **No workspace:** say so and offer `start-here`.

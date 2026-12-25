# The brain's format

One format for all three brain skills. `wiki-lint`'s script checks it.

```
<workspace>/brain/
├── README.md     the page types and rules; the person can edit it
├── index.md      one line a page, by type
├── log.md        what was read, asked or repaired, newest first
├── sources/      one note per source, named after the original file
└── pages/        one file per thing
```

The brain works in any folder. The person opens the whole workspace, not only `brain/`, so links to originals open too.

## Links

One form everywhere: a plain markdown link with a relative path, `[Calendar sync](calendar-sync.md)`. It opens in every markdown editor, in a code host and in Obsidian, which counts it in backlinks and the graph. A `[[slug]]` link is dead text outside a few editors, so the lint turns it into the plain form.

## Brain, context, signals and record

| Folder | What it holds | Who changes it |
|---|---|---|
| `signals/` | Raw sources, as they arrived | Nobody |
| `brain/` | What those sources say, joined up. Read, not approved | These skills |
| `context/` | What is settled: the brief, strategy, personas, glossary | A person approves |
| `record/` | The calls made and how they turned out | The skill that made the call, and a person |

A brain page is a reading of the evidence, never the evidence. An artifact's `[E: path]` cites the original in `signals/`, not `brain/`, because a summary can be wrong. Brain pages carry no claim labels and none of the artifact frontmatter.

## README.md

```markdown
---
page_words: 400          # over this, a page is split
age_days: 90             # a page whose newest source is older is flagged
source_folders: [signals]
---

# The product brain

What our sources say, joined up. Start at [the index](index.md).

## Page types

| Type | One page for each |
|---|---|
| concept | Idea or problem that comes up in more than one source |
| customer-group | Kind of customer |
| competitor | Rival product |
| product-area | Part of our product, built or asked for |
| question | Question we asked, or that a source left open |

## Rules

- Each line says where it came from.
- A new source never overwrites an old line. Where they conflict, both stand under Disagrees.
- Roles, not names.
- The originals are never edited.
- This is a reading of the evidence. A document that needs evidence cites the original.
```

A person adds a type as a table row. In a folder with no `signals/`, `source_folders` names wherever the notes live, or is `[]`.

## A page

```markdown
---
id: calendar-sync                  # the file name
type: product-area
title: Calendar sync
updated: 2027-03-31
sources: [2026-11-18-guide-interviews]
---

# Calendar sync

Two lines at most: what this is, then the most useful thing we know. Nothing the lines below do not say.

## What we know

- One fact a line. ([guide interviews 2026-11-18](../sources/2026-11-18-guide-interviews.md), interview 6)

## Disagrees

- What is in dispute. One side says this, on its date (source). The other says that, on its date (source). What would settle it.

## Links

- [Double-booking](double-booking.md): what it is meant to stop.
```

- The source link ends the line, with the date and the place in the source (an interview, a table, a heading), so a check takes seconds.
- A line that joins sources starts "Taken together" and links each.
- Leave out "Disagrees" when nothing does.
- Words are counted without frontmatter and source links.
- **A question page** adds `state: open`, `part` or `answered`, puts the answer in its summary, and has a "What is missing" section naming the source that would fill each gap.

## A source note

```markdown
---
id: 2026-11-18-guide-interviews    # the original's file name
type: source
title: Guide interviews, November 2026
date: 2026-11-18                   # when the source was made
made_by: product manager           # a role, or "not stated"
original: signals/2026-11-18-guide-interviews.md   # from the workspace, or a URL
ingested: 2027-03-31
checksum: "3f9a0c21b7de"            # first 12 of the original's sha256; leave out for a URL
---

# Guide interviews, November 2026

What it is, in a line or two. [Open the original](../../signals/2026-11-18-guide-interviews.md).

## What it teaches

Five points at most.

## Its limits

Who or what it leaves out, in the source's own terms where it says.

## Pages it touched

- [Calendar sync](../pages/calendar-sync.md): every page with a line from this source.
```

## index.md and log.md

```markdown
## Product area

- [Calendar sync](pages/calendar-sync.md): The page's summary, whole.
```

The whole summary: a reader picks pages by what is known.

```markdown
## 2027-03-31

- **Ingested** [guide interviews](sources/2026-11-18-guide-interviews.md): 6 pages made, 2 changed.
- **Asked** "Would sync stop most double-bookings?" Filed as [a page](pages/would-sync-stop-double-bookings.md).
- **Repaired** one broken link.
```

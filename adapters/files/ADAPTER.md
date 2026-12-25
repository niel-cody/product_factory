# The files adapter

The default for everything. Every artifact is a markdown file with frontmatter in the workspace, so any agent or person can read it, diff it and keep it in git. No tool, account or network is needed.

## What it expects

A workspace folder laid out as `skills/start-here/references/workspace.md` describes, created by `start-here`. Nothing else. If the folder for a type is missing, create it.

## Where each type lives

| Type | Folder | File name |
|---|---|---|
| idea | `ideas/` | `IDEA-001-<slug>.md` |
| research | `research/` | `RES-001-<slug>.md` |
| verdict, decision | `decisions/` | `DEC-001-<slug>.md` |
| prd | `prds/` | `PRD-001-<slug>.md` |
| grill | `prds/` | `PRD-001-grill.md` |
| model | `models/` | `MOD-001-<slug>.md` |
| design, review | `designs/PRD-001/` | `DES-001-<slug>.md` (the front file with frontmatter), `index.html` and one HTML file per screen state, `REV-001-<slug>.md` |
| story | `stories/` | `STORY-001-<slug>.md`; an epic is `REL-001-epic.md` |
| test | `tests/` | `STORY-001-basis.md`, `STORY-001-results.md`, `REL-001-verdict.md`; bugs in `tests/bugs/` |
| release | `launch/REL-001/` | `facts.md`, `notes.md`, `pack.md`, `announcement.md`, `one-pager.md`, `enablement.md` |
| metric | `record/` | `MET-001-<slug>.md` |
| persona | `context/personas/` | `<slug>.md` |
| map of open questions | `ideas/maps/<slug>/` | `map.md` and one file a question, without frontmatter |
| run | `factory/runs/RUN-<date>-<n>/` | `input.md`, `grader.md` |

The slug is the title in lowercase, hyphenated, at most six words.

## The six verbs

| Verb | How |
|---|---|
| **find** | List the type's folder and read each file's frontmatter. To find by meaning (de-duplication), read titles and the first section of each candidate, not the whole file. |
| **read** | Read the file. Frontmatter is state; the body is content. |
| **create** | Take the next number for the prefix: the highest existing number plus one, zero-padded to three digits. Never reuse a number, even from a retired artifact. Write the frontmatter (`standards/artifact-frontmatter.md`), then the body. |
| **update** | Edit in place. Set `updated` to today. If the artifact is `approved`, the change is the `amend-approved-artifact` class (Amber): show the exact change and wait for the person. |
| **link** | Add the other artifact's id to `links` in the frontmatter, on the artifact that depends on or answers the other. Add a markdown link in the body where a reader would want it. |
| **comment** | Append to a `## Comments` section at the end of the file: date, who, the comment. Never edit someone else's comment. |

## Classes and lights

Every write through this adapter is `write-workspace-draft` (Green) unless it amends an approved artifact (Amber) or deletes a file (Red). Deleting is almost never right: set `status: retired` or `superseded` instead and keep the file.

## Ids across adapters

When another adapter is in use for a type (say ideas in an issue tracker), the files adapter still keeps the full file for each artifact, with a `remote:` field holding the tool's link, so the chief can read state from files alone. The yes to a batch covers adding `remote:` to its files, approved ones included: it changes no claim, so `graded` and `status` stay.

## When something is missing

This adapter has no tool to be missing. If the workspace itself is missing, say so and offer `start-here`.

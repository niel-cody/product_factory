# The html adapter

The default for designs. A design is a folder of plain HTML files with one markdown front file, so anyone can open it in a browser straight from the disk, review it, diff it and keep it in git. No tool, account, build step or network is needed.

Set it in `.factory/config.yaml` as `designs: html`. Every other type stays with its own adapter, usually files.

## What it expects

A workspace laid out as `skills/start-here/references/workspace.md` describes. A browser is useful for clicking through and for screenshots, but nothing here needs one. No MCP server or CLI.

## Where a design lives

One folder per PRD, named after it: `designs/PRD-001/`. A design that answers no PRD (a review of a live build, say) gets `designs/DES-001-<slug>/`.

| File | What it is |
|---|---|
| `DES-001-<slug>.md` | The front file. The design artifact itself: frontmatter, the flows and states table linking every screen, questions, drafted words, the output contract, the change log and comments |
| `index.html` | The clickable map of every flow and state, in the order a user meets them |
| `<flow>-<state>.html` | One screen per state, flat in the folder, such as `connect-error.html` |
| `style.css`, `proto.js` | One shared stylesheet; at most one small script |
| `screens/` | Screenshots, one PNG per screen with the same base name, where they could be taken |
| `REV-001-<slug>.md` | Reviews of this design, beside it |

The workspace check reads only `.md` files under `designs/`. That is why state lives in the front file, never in the HTML: the chief reads frontmatter alone.

## Frontmatter

The front file carries the standard block (`standards/artifact-frontmatter.md`) with `type: design`, an id `DES-001` onwards, and:

| Field | Value |
|---|---|
| `station` | `prototype` |
| `links` | The PRD, every story read, and any decision the screens build to |
| `sources` | The PRD, its grill record, the stories and decisions read, the glossary |
| `evidence` | None: a design makes no labelled claims. Its reviews do |

The HTML files carry no frontmatter. Each screen has `<meta name="design" content="DES-001">` and `<meta name="state" content="<flow>: <state>">` in its head, so a screen found on its own leads back to its front file.

## The six verbs

| Verb | How |
|---|---|
| **find** | List the folders under `designs/` and read the frontmatter of each `DES-*.md`. To find the design for a PRD, open `designs/<PRD id>/`. Reviews are the `REV-*.md` files in the same folder |
| **read** | Read the front file first, then `index.html`, then the screens it lists. Screenshots in `screens/` stand in for a screen when no browser is at hand |
| **create** | Take the next DES number in the workspace: the highest plus one, three digits, never reused. Make the folder, write the front file, then `style.css`, the screens and `index.html`. Every screen links back to `index.html` |
| **update** | Edit screens in place, set `updated` on the front file and add a change log line naming each screen changed and the finding or question it answers. If the design is `approved`, the change is `amend-approved-artifact` (Amber): show the exact change and wait |
| **link** | Put ids in the front file's `links`. Add the DES id to the PRD's `links` and a line under its Related section, through the docs adapter; on an approved PRD that is Amber. Inside the folder, link with relative paths only |
| **comment** | Append to a `## Comments` section at the end of the front file: date, who, the screen file, the comment. Never write comments into the HTML, where a reviewer cannot tell them from screen words |

## Classes and lights

| Action | Class | Light |
|---|---|---|
| Write or change a draft design in the workspace | write-workspace-draft | Green |
| Change an approved design, or link it from an approved PRD | amend-approved-artifact | Amber |
| Copy the design into a design tool through another adapter | write-external-tool | Amber |
| Host the prototype on the web or send it outside the workspace | publish-or-send | Red |
| Delete a screen or the folder | delete | Red |

Deleting is rarely right. A state dropped from the plan comes off the map and the change log says why; git keeps the file's history.

## Rules every file follows

- Opens from the file system with no build and no network: no remote fonts, scripts, images or stylesheets, and no absolute paths, so it works offline and on any machine.
- Relative links only, and every link resolves to a file in the folder.
- A state is a separate file, never a script toggle, so a review can cite it by name.

The prototype skill's `references/screen-rules.md` holds the rest.

## When something is missing

- **No browser:** the files still work. Skip screenshots and say so in the front file, with the reason.
- **No `designs/` folder:** create it.
- **Another designs adapter is set but its tool cannot be reached:** write the design here and say so. Never block the line on a design tool.
- **No workspace:** say so and offer `start-here`.

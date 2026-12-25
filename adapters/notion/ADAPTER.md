# The notion adapter

Puts ideas and documents in Notion, for a team that already writes there. Notion has a free plan with limits on storage and, for some workspaces, on blocks. Check the pricing page.

Set `ideas: notion`, `docs: notion` or both in `.factory/config.yaml`. On first use, ask which Notion page to work under and save its address there as `adapter_targets: { ideas: <address>, docs: <address> }`.

**The workspace file is the source of truth.** Every artifact keeps its full file, and the Notion page is a copy for people to read and discuss. Write the file first.

## What goes to Notion

| Setting | Artifacts |
|---|---|
| `ideas: notion` | idea, story, bug, and a short page for the prd they hang under |
| `docs: notion` | prd in full, research, verdict, decision, grill, model, review, test, release, metric, persona, context, risk |
| neither | run records, designs and metric exports stay as files |

One database called `Product Factory` holds them all, one page per artifact, so a link can point at any type. Its first creation is one Amber request: show the properties below.

## What it expects

Notion's own hosted MCP server. Its address and the steps for each client are in Notion's get-started guide. The person signs in and chooses the workspace.

To check it is there, list the tools, then run `notion-search` for the parent page. What you can use depends on the plan, the person's permissions and what an admin allows. `notion-get-tool-access` shows it. If a name below is not listed, use what the server shows you.

## Frontmatter in Notion

The page opens with the file's frontmatter, copied whole except `remote`, in a `yaml` code block. The artifact's text follows. Properties repeat most of it, so people can sort and filter:

| Field | Property | Kind |
|---|---|---|
| `title` | Name | title |
| `id` | Factory ID | text |
| `type`, `status`, `station`, `graded`, `light` | the same names | select |
| `owner` | Owner | text, so it need not be a Notion member |
| `links` | Links | relation to the same database, for ids that have a page |
| `sources` | none | the block only |
| `evidence` | Evidence | number, left empty for types with no claims |
| `updated` | Updated | date |

The block wins. If a property and the block disagree, someone has changed one by hand: ask. A changed status is not an approval.

The file gains `remote:` with the page's address.

## The six verbs

| Verb | How |
|---|---|
| **find** | Query the database for the Factory ID or type with `notion-query-data-sources`, if you have it. Otherwise `notion-search` for the id, then for the problem in other words. Include every status. List the workspace folder as well |
| **read** | `notion-fetch` with the page's address, then `notion-get-comments` |
| **create** | Find first. Take the id from the files adapter. `notion-create-pages` in the database, with the properties, the block and the text. Put the address in the file's `remote` |
| **update** | Fetch first. If someone has edited the page since your last write, show both versions and ask. Then `notion-update-page`: the text, the block and the properties together |
| **link** | Set the Links relation, and keep every id in the block's `links`. An id with no page yet stays in the block |
| **comment** | `notion-create-comment`, with the date and who it is from. Never edit someone else's |

To retire an artifact, set its status to `retired` or `superseded` in the block and the property. Leave the page where it is.

A page with no block was written by a person. Ask who owns it, then make its file with the next id, `status: draft` and `graded: none`.

## Classes and lights

| Action | Class | Light |
|---|---|---|
| Find or read | none | Green |
| Create the database; create, update, link or comment on a page | write-external-tool | Amber: show the place, properties and exact text, and wait |
| Write to a page that is shared to the web | publish-or-send | Red: anyone can read it, so say so and ask |
| Delete or bin a page, comment or property | delete | Red: never offered |

One yes can cover a batch if the person saw every page in it.

## Limits and traps

- **Replacing a page's text can remove what others put in it**, such as subpages or notes. Change only the part that differs. If the tool warns that content will be deleted, stop: that is Red.
- **Search may miss a page you just made**, or one the person cannot see. Not found is not proof. Check for a `remote` in the files before creating.
- **Labels must survive.** Read a page back after the first write and check that `[E: path]`, `[I]` and `[A]` are still plain text, because the evidence share is counted from them.
- **Tables and links may change shape.** Compare the page with the file once per type. Never copy a page back over a file without showing the difference.
- **Paths do not open from Notion.** Use the page's address for an artifact that has one, and plain text for the rest.
- **`@` words can become mentions.** Put story tags such as `@STORY-003 @AC1` inside backticks.
- **Every call counts towards Notion's request limits.** Work through a batch in order. When told to wait, wait, then carry on without repeating what is done.

## When something is missing

- **No server, no sign-in, no access to the page, or a tool is not on this plan:** finish in files, leave `remote` out, and say which artifacts are not in Notion and why. Carry on with the line.
- **It comes back:** offer to send the files that have no `remote`, as one batch. Run find first.
- **No workspace:** say so and offer `start-here`.

Sources: [get started with Notion MCP](https://developers.notion.com/guides/mcp/get-started-with-mcp), [supported tools](https://developers.notion.com/guides/mcp/mcp-supported-tools), [FAQs and tool list](https://developers.notion.com/guides/mcp/tools-faqs), [rate limits](https://developers.notion.com/guides/mcp/rate-limits), [storage limits](https://www.notion.com/help/file-storage-limits-in-notion), [pricing](https://www.notion.com/pricing).

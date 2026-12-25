# The jira adapter

Puts ideas, PRDs, stories and bugs in Jira, and ideas in Jira Product Discovery where a team has it. Both are paid products with small free plans: up to 10 users for Jira, up to 3 creators for Product Discovery. Check the pricing pages.

Set it in `.factory/config.yaml` as `ideas: jira`. Keep `docs: files`. On first use, ask for the site and project keys, and save them there as `adapter_targets: { ideas: <site>/<idea project>, stories: <site>/<delivery project> }`. The two may be the same project.

**The workspace file is the source of truth.** Every artifact keeps its full file, and the Jira item is a copy. Write the file first.

## What goes to Jira

| Artifact | In Jira |
|---|---|
| idea | An idea in Product Discovery, or a Task labelled `type-idea` where there is none |
| prd | An Epic: the problem, the goals and the file's path |
| story | A Story, with the PRD's Epic as its parent |
| bug | A Bug, linked to its story |
| everything else | File only. Name its path in the item it belongs to. Post a verdict as a one-line comment on its idea |

Projects differ. Read the project's own issue types and required fields before the first create, and ask where one of these is missing.

## What it expects

Atlassian's own MCP server, at `https://mcp.atlassian.com/v2/mcp`. In Claude Code: `claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp`, then `/mcp` to sign in. The person signs in. An organisation's admin decides which tools are on.

To check it is there, list the tools, then read one item. The server shows a few main tools, and a `discover` tool finds the rest. **Use the names the server shows you.** This file names only those Atlassian documents or lists.

## Frontmatter in Jira

The description opens with the file's frontmatter, copied whole except `remote`, in a code block. The artifact's text follows. Every field makes the round trip there.

| Field | Also shown as |
|---|---|
| `id`, `title` | The summary: `STORY-003: Show a guide their clashes` |
| `type`, `status`, `station` | Labels: `type-story`, `status-draft`, `station-stories` |
| `owner` | The assignee, once the person confirms which Jira account it is |
| `links` | The parent for a story's PRD, and an issue link for the rest |
| `graded`, `light`, `sources`, `evidence`, `updated` | The block only |

Jira's own status, such as In Progress, belongs to the team's workflow. Leave it alone unless asked. If a label and the block disagree, ask. A changed label is not an approval.

The file gains `remote:` with the item's address. The Jira key, such as `WAY-12`, is never the artifact's id.

## The six verbs

| Verb | How |
|---|---|
| **find** | `searchJiraIssuesUsingJql`, such as `project = WAY AND labels = type-idea ORDER BY created DESC`. Leave status out so closed items show. Try the id, then the problem in other words: `text ~ "calendar clash"`. Read every page |
| **read** | `getJiraIssue`, then its comments through the comment tool the server lists |
| **create** | Find first. Take the id from the files adapter. `createJiraIssue` with project, issue type, summary, description, labels and parent. Put the address in `remote`. If a story's PRD has no Epic, include it in the same request |
| **update** | Read first. If someone has edited it since your last write, show both versions and ask. Then `editJiraIssue`. Moving its status is a separate tool, and only on request |
| **link** | Set the Epic as the story's parent. For the rest, ask `discover` for the tool that links two issues. If there is none, write the keys under the block. Keep every id in `links` too |
| **comment** | The comment tool, with the date and who it is from. Some versions both add and edit: never pass someone else's comment |

To retire an artifact, change its label and block, then ask before moving the item to the workflow's cancelled state. Do not delete it.

An item with no block was written by a person. Ask who owns it, then make its file with the next id, `status: draft` and `graded: none`.

## Ideas and insights in Product Discovery

- An idea is a Jira issue, so the same tools should find, read and create it. If a create fails, pass the idea type by its id, not its name. Read the result back.
- An insight is a piece of evidence attached to an idea. Atlassian says there is a public way to read insights. Whether an agent can add one is unclear: sources disagree. Ask `discover` for an insight tool.
- With no insight tool, add the evidence as a comment: one line, its source and its label. Offer the person the same text to paste in as an insight.
- `sources` in the block is the full list of evidence, with or without insights.
- Formula fields do not come back through the API. Never read a score from one, and never report it as zero.

## Classes and lights

| Action | Class | Light |
|---|---|---|
| Find or read | none | Green |
| Create, update, link, comment, label or move status | write-external-tool | Amber: show the project, type, fields and exact text, and wait |
| Delete an item, comment or link | delete | Red: never offered |

One yes can cover a batch if the person saw every item in it.

## Limits and traps

- **Labels cannot hold spaces.** Hyphens keep them simple to search.
- **Setting labels may replace the whole set.** Read the current ones and send them all, unless the tool says it adds.
- **Description formats differ.** Read the tool's input for markdown or Atlassian's own format, and check that the code block kept its line breaks.
- **`@` words can notify people.** Put story tags such as `@STORY-003 @AC1` inside backticks.
- **Other people's rules run too.** A new item may trigger automation or email. Say so when asking.

## When something is missing

- **No server, no sign-in, no access, or a tool fails:** finish in files, leave `remote` out, and say which artifacts are not in Jira and why. Carry on with the line.
- **It comes back:** offer to send the files that have no `remote`, as one batch. Run find first.
- **No workspace:** say so and offer `start-here`.

Sources: [Atlassian MCP server](https://github.com/atlassian/atlassian-mcp-server), [supported tools](https://support.atlassian.com/atlassian-rovo-mcp-server/docs/supported-tools/), [connector tool list](https://claude.com/connectors/atlassian), [Product Discovery integrations](https://www.atlassian.com/software/jira/product-discovery/guides/integrations/overview), [Jira pricing](https://www.atlassian.com/software/jira/pricing), [Product Discovery pricing](https://www.atlassian.com/software/jira/product-discovery/pricing).

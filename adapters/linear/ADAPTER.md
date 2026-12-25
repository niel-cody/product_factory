# The linear adapter

Puts ideas, PRDs, stories and bugs in Linear, for a team that already plans there. Linear has a free plan with a cap of 250 issues and two teams. Check the pricing page before moving a large backlog in.

Set it in `.factory/config.yaml` as `ideas: linear`. Keep `docs: files`. On first use, ask which team to use and save it there as `adapter_targets: { ideas: <team key> }`.

**The workspace file is the source of truth.** Every artifact keeps its full file, and the Linear issue is a copy. Write the file first.

## What goes to Linear

| Artifact | In Linear |
|---|---|
| idea, story, bug | An issue holding the same text |
| prd | A short parent issue: the problem, the goals and the file's path. Its stories are sub-issues |
| everything else | File only. Name its path in the issue it belongs to. Post a verdict as a one-line comment on its idea |

## What it expects

Linear's own MCP server, at `https://mcp.linear.app/mcp`. In Claude Code: `claude mcp add --transport http linear-server https://mcp.linear.app/mcp`, then `/mcp` to sign in. The person signs in, never the agent.

To check it is there, list the server's tools, then read one issue. Linear's docs say the tools find, create and update issues, projects and comments, but list no names. **Use the names the server shows you.** Guides disagree on them.

## Frontmatter in Linear

The description opens with the file's frontmatter, copied whole except `remote`, in a `yaml` code block. The artifact's text follows. Every field makes the round trip there.

| Field | Also shown as |
|---|---|
| `id`, `title` | The issue title: `STORY-003: Show a guide their clashes` |
| `type`, `status`, `station` | Labels in three groups with those names. A Linear issue can hold only one label from a group, which suits all three |
| `owner` | The assignee, once the person confirms which Linear member it is |
| `links` | The parent for a story's PRD, and a relation for the rest |
| `graded`, `light`, `sources`, `evidence`, `updated` | The block only |

Linear's workflow state (such as Todo or In Progress) belongs to the team. It says where the work is, not whether the artifact is approved. Leave it alone unless asked. If a label and the block disagree, ask. A changed label is not an approval.

The file gains `remote:` with the issue's address. Linear's own key, such as `WAY-12`, is never the artifact's id.

## The six verbs

| Verb | How |
|---|---|
| **find** | List or search the team's issues in every state, archived too if the tool allows it. Try the id, then the problem in other words. List the workspace folder as well |
| **read** | Get the issue, then its comments. The block is the state and the rest is content |
| **create** | Find first. Take the id from the files adapter. Send team, title, description, labels and parent. Put the address in the file's `remote`. If a story's PRD has no parent issue, include it in the same request |
| **update** | Read the issue first. If someone has edited it since your last write, show both versions and ask. Then send the changed text and labels |
| **link** | Set the parent for a story under its PRD. For the rest, use a relation: related, blocked, blocking or duplicate. Keep every id in the block's `links` too |
| **comment** | Add a comment with the date and who it is from. Never edit someone else's |

To retire an artifact, change its status label and block, then move the issue to the team's cancelled state. Do not delete it.

An issue with no block was written by a person. Ask who owns it, then make its file with the next id, `status: draft` and `graded: none`.

## Classes and lights

| Action | Class | Light |
|---|---|---|
| Find or read | none | Green |
| Create, update, link, comment, label or change state | write-external-tool | Amber: show the team, title, labels and exact text, and wait |
| Delete an issue, comment or label | delete | Red: never offered. Cancel the issue instead |

One yes can cover a batch if the person saw every item in it.

## Limits and traps

- **The free cap.** Count the stories before a batch. If they will not fit, say so and keep them in files. Check whether archived issues count on the pricing page.
- **A write tool may both create and update.** With no issue named, it may make a new one. Read the tool's description, and always pass the issue when updating.
- **Sending labels may replace the whole set.** Read the current ones and send them all, unless the tool says it adds.
- **Teams can set parents to close with their sub-issues.** That does not make the PRD done. The file decides.
- **New sub-issues can copy the parent's project and cycle.** Check them after creating.
- **`@` words can notify people.** Put story tags such as `@STORY-003 @AC1` inside backticks.
- **Paths do not open from Linear.** Write them as plain text unless the file has an address the team can open.
- **Read one item back after a batch**, to check the yaml block kept its line breaks.

## When something is missing

- **No server, no sign-in, no access to the team, or a tool fails:** finish in files, leave `remote` out, and say which artifacts are not in Linear and why. Carry on with the line.
- **It comes back:** offer to send the files that have no `remote`, as one batch. Run find first.
- **No workspace:** say so and offer `start-here`.

Sources: [Linear MCP server](https://linear.app/docs/mcp), [parent and sub-issues](https://linear.app/docs/parent-and-sub-issues), [issue relations](https://linear.app/docs/issue-relations), [labels](https://linear.app/docs/labels), [auto-close](https://linear.app/changelog/2024-09-06-auto-close-parent-and-sub-issues), [pricing](https://linear.app/pricing).

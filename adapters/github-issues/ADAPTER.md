# The github-issues adapter

Puts ideas, PRDs, stories and bugs on GitHub Issues, where a team can see, discuss and pick them up. Issues, Projects and Discussions come with a free GitHub account.

Set it in `.factory/config.yaml` as `ideas: github-issues`. Keep `docs: files`. On first use, ask which repo to use and save it there as `adapter_targets: { ideas: OWNER/REPO }`.

**The workspace file is the source of truth.** Read the state of the line from the files, because grades of file-only artifacts never reach an issue. Every artifact keeps its full file, and the issue is a copy for people to work from. Write the file first, then the issue.

## What becomes an issue

| Artifact | Where it lives |
|---|---|
| idea, story, bug | Full file, and an issue holding the same text |
| prd | Full file, and a short parent issue: the problem, the goals and the file's path. Its stories hang under it |
| verdict, decision | File only. Post the call in one line, with the file's path, as a comment on the issue it answers |
| research, grill, model, design, review, test, release, metric, persona, context, risk, run | File only. Name the path in the issue it belongs to |

## What it expects

The GitHub command line tool, `gh`, or a GitHub MCP server with its issue tools on. The commands below use `gh`.

1. `gh --version`. The `--parent` flag and `gh discussion` need 2.94.0 or later. Older versions use the REST form.
2. `gh auth status` says who is signed in.
3. `gh api repos/OWNER/REPO --jq '{visibility, has_issues, permissions}'` shows who can read it, whether issues are on, and whether you can write. Labels need push access.

Most ordinary `gh issue` commands use GraphQL. Where a network allows only REST, they fail and `gh api` still works. Use the REST form from then on.

## Frontmatter on an issue

The title is `STORY-003: Show a guide their clashes`. The body starts with the file's frontmatter, copied whole except `remote`, then the artifact's text:

````markdown
```yaml
id: STORY-003
type: story
title: Show a guide their clashes
status: draft
station: stories
owner: Sam Rivera
links: [PRD-001, DEC-004]
sources: [prds/PRD-001-guide-calendar-sync.md]
updated: 2027-01-14
graded: pass
light: amber
```
````

- Every field, `evidence` included, makes the round trip in this block. Never retype one.
- Three fields are also labels, to filter by: `type:story`, `status:draft`, `station:stories`. If a label and the block disagree, ask. A changed label is not an approval.
- `owner` is a name. Assign the issue only to a GitHub login the person gives you.
- The file gains `remote: https://github.com/OWNER/REPO/issues/12`. The issue number is never the artifact's id.

## The six verbs

Save each body as `issue-<id>.md` in the run folder. That is the exact text the person approves. An issue number that does not exist yet is written `(#<IDEA-002>)` and swapped for the real one on sending. Under the block, name the artifact's own file (`File: ideas/IDEA-002-slug.md`), so its paths have a base. For REST, `repos/OWNER/REPO` is shortened to `$R`: run `R=repos/OWNER/REPO` in the same command.

| Verb | `gh` | REST |
|---|---|---|
| **find** | The first command below | The second command below |
| **read** | `gh issue view 12 -R OWNER/REPO --json number,title,body,labels,state,comments,url` | `gh api $R/issues/12` and `gh api --paginate $R/issues/12/comments` |
| **create** | `gh issue create -R OWNER/REPO --title "..." --body-file FILE --label type:idea --label status:draft --label station:signal` | `gh api $R/issues -f title="..." -F body=@FILE -f "labels[]=type:idea" -f "labels[]=status:draft" -f "labels[]=station:signal"` |
| **update** | `gh issue edit 12 -R OWNER/REPO --title "..." --body-file FILE --remove-label status:draft --add-label status:approved` | `gh api -X PATCH $R/issues/12 -f title="..." -F body=@FILE`, then `gh api $R/issues/12/labels -f "labels[]=status:approved"` and `gh api -X DELETE $R/issues/12/labels/status:draft` |
| **link** | Story under its PRD: `gh issue edit 10 -R OWNER/REPO --add-sub-issue 12`, or `--parent 10` on create | `ID=$(gh api $R/issues/12 --jq .id)`, then `gh api $R/issues/10/sub_issues -F sub_issue_id=$ID` |
| **comment** | `gh issue comment 12 -R OWNER/REPO --body-file FILE` | `gh api $R/issues/12/comments -F body=@FILE` |

```bash
gh issue list -R OWNER/REPO --state all --label type:idea --limit 500 --json number,title,body,labels,state,url
gh api --paginate "$R/issues?state=all&labels=type:idea&per_page=100" --jq '.[] | select(.pull_request | not) | {number, title, body, state}'
```

- **Find** before every create, in all states. Look for the id in titles first, then for the same problem in other words. Also list the workspace folder.
- **Create** takes its id from the files adapter. Then put the issue's address in the file's `remote`. A story needs its PRD's parent issue: if there is none, include it in the same request.
- **Update** reads the issue first. If someone has edited it since your last write, show both versions and ask which holds. Never write over their words. When comparing an issue with its file, ignore blank lines: GitHub changes them.
- **Link** keeps every id in the block's `links`. Under the block, add a line such as `Answers: PRD-001 (#10)`. Only stories under a PRD become sub-issues.
- **Retire** by closing: `gh issue close 12 -R OWNER/REPO --reason "not planned"`, or `gh api -X PATCH $R/issues/12 -f state=closed -f state_reason=not_planned`. Close as `completed` only when the owner says it is delivered. Closing an issue does not change the file: set `status: retired` there only if the owner retires the artifact.
- **Labels** must exist first: `gh label create type:idea -R OWNER/REPO`, or `gh api $R/labels -f name=type:idea -f color=ededed`. Show the list once and make them together.

An issue with no block was written by a person. Ask who owns it, then make its file with the next id, `status: draft` and `graded: none`. Offer to add the block to the issue.

## Projects and discussions

**A project** is an optional board over the issues. Nothing is read back from it. Adding to one needs `gh auth refresh -s project`, which the person runs.

- Add an issue: `gh project item-add 1 --owner OWNER --url ISSUE_URL`. REST: `gh api users/OWNER/projectsV2/1/items -f type=Issue -f owner=OWNER -f repo=REPO -F number=12`, with `orgs/` in place of `users/` for an organisation.
- Group or filter the board by the `station:` labels, so there is no second copy of the state.

**Discussions** are a place to hear from people, not where artifacts live. `gh discussion list -R OWNER/REPO` and `gh discussion view 5 -R OWNER/REPO` read them. The command is a preview, so check `gh discussion --help`. Save what matters to `signals/`, without names, and cite that file. GitHub's REST description lists no paths for a repo's discussions. If GraphQL is closed, ask the person to paste the thread.

## Classes and lights

| Action | Class | Light |
|---|---|---|
| Find or read | none | Green |
| Create, update, link, comment, label, close, add to a project | write-external-tool | Amber: show the repo, title, labels and exact body, and wait |
| Any of those in a public repo | publish-or-send | Red: anyone can read it, so say so and ask |
| Delete an issue, comment or label | delete | Red: never offered. Close the issue instead |

One yes can cover a batch, such as eight stories, if the person saw all eight.

## Limits and traps

- **Story tags look like people.** `@STORY-003 @AC1` can notify a stranger. In the issue, put every tag inside backticks. Do the same for any other `@` word that is not a login the person approved.
- **Links to files break.** Turn them into full GitHub addresses if the file is pushed to a repo the reader can open. Otherwise write the path as plain text.
- **Without push access, labels are dropped with no error.** Read the issue back after creating it.
- **Sending `labels` in a PATCH replaces every label.** Use the label commands above.
- **A sub-issue takes the issue's `id`, not its number.** One parent holds up to 100 sub-issues, under the same repo owner.
- **REST lists pull requests as issues.** The filter above drops them.
- **Creating many issues fast can hit a limit.** Write one at a time. If stopped, note which are done and carry on later without repeating them.
- **Very long bodies are refused.** If GitHub says so, send a summary and the file's path.

## When something is missing

- **No `gh`, no sign-in, no access, issues switched off, or a command fails:** try the REST form once. If that fails, finish in files, leave `remote` out, and say which artifacts are not on GitHub and why. Carry on with the line.
- **It comes back:** offer to send the files that have no `remote`, as one batch. Run find first.
- **No workspace:** say so and offer `start-here`.

Sources: [REST issues](https://docs.github.com/en/rest/issues/issues), [REST sub-issues](https://docs.github.com/en/rest/issues/sub-issues), [adding sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues), [REST project items](https://docs.github.com/en/rest/projects/items), [discussions](https://docs.github.com/en/graphql/guides/using-the-graphql-api-for-discussions), [gh 2.94.0](https://github.blog/changelog/2026-06-10-manage-sub-issues-types-and-dependencies-from-github-cli/), [gh manual](https://cli.github.com/manual), [GitHub MCP server](https://github.com/github/github-mcp-server).

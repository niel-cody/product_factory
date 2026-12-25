# The build notes

What comes back from the build, one file per story, and the lines added to the story. The next reader is a tester who was not there.

## The file

`build-STORY-n.md` in the run folder, with `run` frontmatter and the run's id plus a suffix, such as `RUN-2027-04-02-1-build-story-091`. **At most 120 words** under the frontmatter. Cut the description of what was built first, because the story already says it. Never cut a difference or a simulated part.

| Line | What it holds |
|---|---|
| **Build** | The link, and the exact version: a commit, a build number or a dated copy of the folder |
| **Built** | The criteria it delivers, by id |
| **Differs** | Each difference from the story, why, and whether its owner agreed. "None" if none |
| **Bar** | Each change to a criterion, scenario, expected value or approved check, with its reason. "No changes" if none |
| **Simulated** | Each part that is pretended: a fake payment, a fixed list, a message that is written down but not sent |
| **Held** | The scenarios left out because their value waits on the owner |
| **Failed first** | Where the output is that shows the checks failing before the code |
| **Checked by** | Who ran the checks, not the builder, with the date, the build and the counts |
| **How to run** | The steps from nothing to the first screen, with any test account |

## An example

Invented for this page, on the example story STORY-091.

> - **Build:** branch `calendar-close`, commit `4f2a9c1`
> - **Built:** AC1 to AC5
> - **Differs:** none
> - **Bar:** the check for S01 now refreshes the page before it looks for "Closed", because the page does not update itself. The basis is unchanged. Asked Sam Rivera, 2027-04-02; no answer yet
> - **Simulated:** the calendar read runs from a button, not every 30 minutes
> - **Held:** S10
> - **Failed first:** `first-run-091.txt`, 9 of 9 failing
> - **Checked by:** Sam Rivera, 2027-04-02, commit `4f2a9c1`, 9 of 9 passing
> - **How to run:** run `start.sh`, then sign in as the test guide

The Bar line does its job here: 9 of 9 pass, and the reader still knows one of the nine was made easier to pass.

## The lines in the story

Set `station: build` and `updated`, and add this at the end of the story. Keep it to two lines, because the story has a word limit of its own:

```markdown
## Build

Built in [branch calendar-close, commit 4f2a9c1](<link>), checked by Sam Rivera from a clean copy on 2027-04-02.
Notes: [build notes](../factory/runs/RUN-2027-04-02-1/build-STORY-091.md).
```

Tick a criterion's box only when the named run shows it passing. Ticking a box is not a change to the bar.

## When a build stops part way

Write the notes anyway. Add which criteria pass, which fail and which were not begun, the files changed, and the question that stopped it. The next session starts from the notes, not from the last one's memory.

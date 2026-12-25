---
name: release-notes
description: >-
  Turns what shipped in a release into short notes for customers, the team and support, all from one
  table of what really went out. Use for "write the release notes", "we shipped this, tell people",
  "what's new in this release", "tell customers we're withdrawing this". Do NOT use for an announcement,
  one-pager or sales sheet (launch-pack), to turn test results into bugs or a verdict (tests-to-bugs) or
  to see whether it worked (metrics-review).
license: Apache-2.0
metadata:
  tier: job
  stage: launch
  station: "14"
  status: new
  tested-on: claude-opus
---

# Release notes

## What it is

The notes people read when something ships: one version for customers, one for the team, one for support. It speeds up the hour on release day when someone asks around to find out what went out.

The one principle: **facts first, words second.** One table says what shipped, what shipped but nobody can see, and what did not ship. Every line written afterwards comes from that table. The commonest failure is announcing something that did not ship, and it starts when notes are written from the plan.

## The map

| Reads | Writes |
|---|---|
| The release brief (`stories/REL-n-build-brief.md`), and the Build section of each story it lists | `launch/REL-n/facts.md`, id `REL-n-facts` |
| The release verdict (`tests/REL-n-verdict.md`), test results and open bugs (`tests/`) | `launch/REL-n/notes.md`, id `REL-n` |
| The PRD, its decisions and the signals behind it, for the why and the limits | One row in `record/track-record.md` |

Both files are `type: release`, `station: launch`, in the shapes of the [notes template](references/notes-template.md). Stories come through the tracker adapter, documents through the docs adapter; files by default. If a tool cannot be reached, use the workspace's files and say so.

## Mode

| Action | Class | Light |
|---|---|---|
| Write or change draft facts and notes | write-workspace-draft | Green |
| Change notes a person approved | amend-approved-artifact | Amber: show before and after, and wait |
| Put a draft into a tool other than files | write-external-tool | Amber |
| Send, post or publish any version | publish-or-send | Red: a person does it |

## Workflow

1. **Fix the release.** Name the release, its owner, its readers and the stories its build brief lists. Reuse the brief's REL number; with no brief, take the next free one. The brief gives you the list to check and nothing else. For a withdrawal, or a change with no release, use the small mode below. Done when every planned story is listed.
2. **Check the verdict.** Read `tests/REL-n-verdict.md`, and check that it covers the build that went out.
   - **Red, or no verdict:** stop. Write no notes. Tell the owner what is open and who can clear it.
   - **Amber:** name each open point to the owner and ask whether to go on. Quote the answer in `facts.md`.
   - **Green:** go on.

   Done when the verdict, its date and any answer are in `facts.md`.
3. **Build the facts table.** Give every listed story one row and one state:
   - `shipped`: it has a build link, its tests passed on that build, and a source says who can see it now, or from which date by a recorded release decision;
   - `shipped, not visible`: it is in the build but switched off, hidden, or nobody can say who sees it;
   - `not shipped`: no build link, failed, or pulled.

   A story marked done with no build link is `not shipped`, and so is any part its build notes call simulated, until someone confirms in writing that the real one is live. If the tests ran on an older build, ask the owner before you give it a state. Add one row for each known fault a reader could meet. Done when every story has a state and a source, and the owner has seen the table.
4. **Group and find the why.** Group the shipped rows by what the reader can now do. One group may join three stories; a story nobody would notice joins none. Give each group one reason it matters to that reader, with its source. If no source holds the reason, ask the owner one question with two or three options. Show the groups and reasons as the outline. Done when the person confirms them.
5. **Write three versions.** Write each one fresh for its reader; a trimmed copy of another version answers the wrong questions.

   | Version | Holds | Words |
   |---|---|---|
   | Customers | why it matters, what changed, what to do, what it does not do | 200 |
   | The team | what is live and for whom, what is not, known faults, who to ask | 120 |
   | Support | what people will ask, the answer, known faults and what to do meanwhile | 250 |

   End each line that states a fact with its row, as `<!-- F2 -->`; readers never see it. Over the limit, cut the smallest change first, never a known fault or an instruction. Mention a later release only if a decision sets it, and say it may change. Done when all three versions are written.
6. **Check and grade.** From the workspace, run `node <this skill>/scripts/check-copy.mjs launch/REL-n`. It fails a version over its limit, or one that says something is live when its row says otherwise. Read each line it lists as unmarked: give it a row or cut it. Then hand both files to `verify-before-send` as a separate pass, with the sources they list. Done when the script and the grade both pass.
7. **Show it and stop.** Run the script with `--clean` on `notes.md` and show the owner those exact words, with who would get each version. Write the track-record row. Nothing is sent. If the release is worth more than notes, offer `launch-pack`. A correction goes to `log-correction`. Done when the owner has the words and the read-back date.

**Small mode: a withdrawal, or a change with no release.** The reason carries it, so do not start without one that has a source, usually a decision. Skip steps 2 and 4. The facts table has one row for each thing that ends or changes, in the state `withdrawn` or `changed`. Customers read, in 120 words: what ends, when, why, what happens to what they already have, and what to do.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- The verdict is Green, or Amber with the owner's quoted yes. A withdrawal needs neither.
- Every planned story has one state, decided from its build link and test verdict, with a source.
- Every fact in the notes carries its row, and `check-copy.mjs` passes.
- Each group leads with why it matters, from a source or the owner's answer.
- Customers can see what is not included and any known fault they could meet.
- No later release is promised without a decision.
- The owner has seen the exact words; nothing was sent.

## Output contract

The notes make one call: that these things are live for these people. Its four parts sit at the end of `facts.md`:

- **Baseline**: what the reader could do before, with its source.
- **Trade-off**: what telling people now costs, such as the faults they will meet.
- **Confidence**: lowered by an Amber point or a state the owner could not confirm.
- **Check date**: within 14 days of sending. Read each shipped row against the live product and the questions support has had.

It adds one row to `record/track-record.md`, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

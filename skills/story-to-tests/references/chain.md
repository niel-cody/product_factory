# The chain

How `story-to-tests` runs its three steps: what each is given, where each writes, how the cycles stop, how a large set splits, and where each gap goes. The steps hold the method; this page holds only the order and the hand-overs.

## What each step is given

| Step | Given | Writes |
|---|---|---|
| `build-basis` | The story path and the workspace root; on a rebuild, also the check report and the item ids to rebuild | The basis parts of `tests/STORY-n-basis.md` |
| `check-basis` | The story path and the basis path. Nothing else: no plan, no earlier report, no note from the doer | `check-STORY-n-1.md` in the run folder, then `check-STORY-n-2.md` on a second cycle |
| `write-scenarios` | The basis path, the check report paths, the story path and the `tests/` folder | The rest of `tests/STORY-n-basis.md` |

The checker opens the story's sources itself, from the links and citations in the story, so it forms its own list before it reads the basis. Handing it the doer's source list would tell it where to look and what to skip.

The basis is written once, in the tests file, and each step adds its own parts. The run folder holds only the run's input and outputs and the check reports.

Each check report carries `run` frontmatter as the [run record](../../run-the-line/references/run-record.md) sets out, with the run's id and a suffix such as `-check-story-026-1`. The check reports are named test results: the grader may read them.

## The cycles

1. Build, then check.
2. A clean report (no T, M, U or W items) ends the cycle. Gaps (G items) are not a reason to rebuild: they are the story's, not the basis's.
3. Otherwise, rebuild on exactly the listed items. The report says where to look; the source is still what settles each item.
4. Check again with a new checker, which reads the sources afresh and never sees the first report, because a checker who has read the first report checks the fixes, not the basis.
5. Stop. What the second check still lists goes to the hand-off's Open items, each with the claim and the rows it holds, and the story owner rules.

## A large set

A story set larger than one doer can hold well splits into groups.

- **Group** stories that share PRD rules, up to five a group, because a checker holding neighbours sees a rule one story hands to another.
- **One doer per group** runs `build-basis`, and later `write-scenarios`, for its stories.
- **One fresh checker per group** gets only that group's story paths and basis paths.
- **The neighbour check** in `write-scenarios` reads every `tests/` file, across groups, once all groups have written.
- **One grader** grades the whole set after every group is done.

Where sub-agents are not available, run the groups one after another. Run each check in a fresh session given only the paths, and write in `outputs.md`: `check-basis ran in a fresh session, not independent`, because the same person or setup started both passes. Where even a fresh session is not possible, the check runs in the same context and `outputs.md` says so; the hand-off's confidence drops a band.

## Where each gap goes

`check-basis` sorts every gap into one kind. The story's status decides where it goes.

| Kind | Draft story (pre-build mode) | Approved story (owner mode) |
|---|---|---|
| Story not well formed: the PRD or a decision settles it, the story does not carry it | `prd-to-stories`, to groom the story | `prd-to-stories`, as an Amber change to an approved story |
| Criterion gap: an oracle says what is expected | `prd-to-stories`, to add the criterion in a re-cut | The story owner, as a proposed criterion with its oracle and values; a yes goes through `prd-to-stories` as an Amber change |
| Decision needed: no oracle | The story's open questions, through `prd-to-stories` | The story owner, as a question |
| New requirement | Not covered; the owner is told it belongs in a later story or PRD | The same |
| Not checked: the source cannot be compared | The person named to check it | The same |

A proposed criterion with no oracle is never sent: without a source that says what is expected, it is a question.

## Recording the answer

- **Answered.** The gap's row quotes the person word for word: `Sam Rivera answered, 2026-12-20: "..."`. A value in the answer goes into the rows that waited on it, which name the gap.
- **Held.** The gap's row names the owner, the date the answer is due, and every scenario row it holds: `Held: Sam Rivera by 2027-02-26; holds S07, S08`. Each held row reads `Ask owner: <question>` in its expected column.
- **Routed.** A gap sent to `prd-to-stories` is held the same way, with the owner of the story and the date of the re-cut.

A yes given before the person has seen the exact change approves nothing. Show the proposed criterion, or the before and after of a story line, then record the answer.

## A rerun

A new run on a story that already has a test basis opens a new run folder. `build-basis` replaces the basis parts of the tests file, working from the sources and never from the old claims, and leaves the scenarios alone. `write-scenarios` then keeps each scenario's id where what it tests is unchanged, matching on the criterion, row or rule in its Value from, and points it to the new claim ids. A scenario whose claim is gone is marked `retired`, never deleted. On an approved basis this is an Amber change: before anything is written, say what will change and wait, then show the before and after.

## Unreadable sources

Name the source and why it could not be read (missing, moved, a link with no access). Ask go on or stop. Going on, every claim that rests on it is `not checked`, its rows are held, and the hand-off's confidence says so.

---
name: launch-pack
description: >-
  Builds the pack for a release worth more than notes: announcement, one-pager, a sheet for support and
  sales, and a rollout list, sized to what shipped. Use for "plan the launch", "write the announcement",
  "make a one-pager for this feature", "get sales and support ready". Do NOT use for release notes or a
  withdrawal notice (release-notes), to check a document before it goes out (verify-before-send) or to
  measure the result (metrics-review).
license: Apache-2.0
metadata:
  tier: job
  stage: launch
  station: "14"
  status: new
  tested-on: claude-opus
---

# Launch pack

## What it is

The pieces people need when a release deserves more than notes. It speeds up the week before a launch, when marketing, sales and support each write their own version of what the thing does.

The one principle: **one message, no bigger than the release.** Every piece says the same thing to a different reader, and each claim has a source. A campaign for a pilot of 50 people sells something most readers cannot have.

## The map

| Reads | Writes, in `launch/REL-n/` |
|---|---|
| `facts.md` and `notes.md` from `release-notes` | `pack.md`, id `REL-n-pack`: size, message, claims, rollout |
| The PRD: who it is for, limits, metrics and their dates | `announcement.md`, id `REL-n-announcement` |
| `signals/` and `context/personas/`: the problem in people's words | `one-pager.md`, id `REL-n-one-pager` |
| `decisions/`, for limits and anything promised | `enablement.md`, id `REL-n-enablement` |

It also adds one row to `record/track-record.md`. All files are `type: release`, `station: launch`, in the shapes of the [pack template](references/pack-template.md), through the docs adapter; files by default. If its tool cannot be reached, write the files and say so.

## Mode

| Action | Class | Light |
|---|---|---|
| Write or change draft pieces | write-workspace-draft | Green |
| Change a piece a person approved | amend-approved-artifact | Amber: show before and after, and wait |
| Put a draft into a tool other than files | write-external-tool | Amber |
| Send, post or publish any piece, or start the rollout | publish-or-send | Red: a person does it |
| Pay for placement, print or an event | spend-money | Red |

## Workflow

1. **Start from the facts table.** Open `facts.md`. If there is none, or the build has changed since, run `release-notes` first. This skill adds no facts about the product: if a piece needs one, it goes into the table by that route. Done when the table matches the build that is live.
2. **Size it.** Ask first whether it needs a launch at all, and recommend one size:

   | Size | When | Pieces |
   |---|---|---|
   | None | The notes tell people all they need | Stop here and say so |
   | Invited | A pilot, a trial or a named group | An invitation (as the announcement), the support sheet, a rollout list |
   | Open | Anyone it was built for can use it now | All four |

   At the invited size, the invitation and the support sheet replace the customer and support notes, so nobody gets the same news twice. Write in `pack.md` which pieces are left out and why. Done when the owner agrees the size.
3. **Write the message.** Five lines in `pack.md`: who it is for; the problem, in words they use in the signals; what it does; the proof there is today; the honest limit. Then list every claim the pieces will make, `C1` on, each with its source.
   - A benefit nobody has measured is written as "We expect...", with the date we will know, taken from the PRD.
   - Quote a customer only when a file records their permission for this use. Otherwise say it plainly, with no quote marks and nothing that identifies them.
   - If there is no proof yet, write "none yet". Do not fill the line.

   Show the message as the outline. Done when the owner confirms the five lines.
4. **Write the pieces.** Only those the size calls for. End each line that makes a claim with its row, as `<!-- C1 -->` or `<!-- F2 -->`; readers never see it.

   | Piece | Holds | Words |
   |---|---|---|
   | Announcement or invitation | The problem, what they can do now, how to start, the limit | 200 |
   | One-pager | The message in full, on one side: problem, what it does, proof, limits, how to get it | 350 |
   | Enablement | Questions and answers, who it is not for, what not to promise, what to do when it fails | 400 |

   Over the limit, cut background first, then the least-asked question. Never cut the limit or what to do when it fails. Done when each piece is written.
5. **Plan the rollout.** One row for each step: who gets what, the date, the owner, and what must be true first. Support reads its sheet before the first customer hears. Then write how to stop: the signal, who decides, what they switch off, and what people are told. A date or owner you cannot find stays `Ask`. Done when each step has a date and a person, or an `Ask`.
6. **Check and grade.** From the workspace, run `node <the release-notes skill>/scripts/check-copy.mjs launch/REL-n`. It fails a piece over its limit, a claim with no source, or a line that says something is live when its row says otherwise. Read every line it lists as unmarked: source it or cut it. Read the pieces side by side and fix any that disagree. Hand the pack to `verify-before-send` as a separate pass, with the sources it lists. Done when the script and the grade both pass.
7. **Show it and stop.** Show the owner the exact words of each piece (run the script with `--clean`), who would get it and every open `Ask`. Write the track-record row. Nothing is sent. Offer `metrics-review` for the date the PRD sets. A correction goes to `log-correction`. Done when the owner has the pieces and knows what waits on them.

**Split work.** Once the message is agreed, step 4 can run one sub-agent per piece, each given `pack.md`, `facts.md` and its row of the table. Without sub-agents, write the enablement sheet first: its questions show what the announcement has to say.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- The size is agreed by the owner, and `pack.md` says what was left out and why.
- The message names who, problem, what it does, proof today and limit.
- Every claim has a source; every unmeasured benefit says what we expect and when we will know.
- No quote without recorded permission.
- `check-copy.mjs` passes, and no two pieces disagree.
- Enablement says who it is not for, what not to promise and what to do when it fails.
- The rollout has owners, dates and a way to stop. Any `Ask` is in front of the owner.
- The owner has seen the exact words; nothing was sent.

## Output contract

The pack makes one call: that this release is worth a launch of this size, with this message. Its four parts sit at the end of `pack.md`:

- **Baseline**: how many people the release is for, and what they do today, with sources.
- **Trade-off**: what this size gives up, such as the people who will not hear yet.
- **Confidence**: and what would change it. No higher than the PRD's headline while the benefit is unproven.
- **Check date**: when the expected benefit is read, and which metric.

It adds one row to `record/track-record.md`, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

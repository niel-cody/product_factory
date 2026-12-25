---
name: prd-to-stories
description: >-
  Cuts a grilled PRD into vertical slices sized S or M, each with tagged Given/When/Then criteria, an
  examples table and a build brief for engineers and coding agents, each source-checked against the PRD.
  Use for "write the stories", "cut this PRD into stories", "re-cut these layer stories", "groom this
  story". Do NOT use to write the PRD (write-prd), to settle its open questions (grill-me) or to derive
  test cases from a story (story-to-tests).
license: Apache-2.0
metadata:
  tier: workflow
  stage: deliver
  station: "9"
  status: new
  tested-on: claude-opus
---

# PRD to stories

## What it is

Cuts a grilled PRD into stories that an engineer, a tester and a coding agent can each work from without guessing. It speeds up grooming before planning: the owner arrives with a proposed set for the team to challenge, not a blank board.

The one principle: **slice through, not across.** A story is the smallest change a named person can notice, working end to end. Front end, back end and data are tasks inside a story, because a layer cannot be shown working on its own.

A story is at most 700 words and reads in two minutes. The PRD holds the rules; a story says what a person will see and cites the rule.

## The map

| Reads | Writes |
|---|---|
| `prds/PRD-n` and `prds/PRD-n-grill.md`, through the docs adapter | `stories/STORY-n-<slug>.md`, status `draft` |
| `decisions/`, `models/`, `context/personas/`, `context/glossary.md` | The same stories in the work tracker, through the ideas adapter, when the workspace keeps work there |
| `designs/PRD-n/`: prototypes and screenshots | One row in `record/track-record.md` |
| Existing `stories/` that link the PRD | |
| The code, read only, when `.factory/config.yaml` or the PRD names a repository | |

The files adapter always keeps a story file, so the chief can read state from files alone. When the tracker is not reachable, write the files and say so.

## Mode

| Action | Class | Light |
|---|---|---|
| Draft, split or rework a story nobody has approved | write-workspace-draft | Green |
| Groom or re-cut a story a person approved | amend-approved-artifact | Amber: show before and after, and wait |
| Write stories into a work tracker | write-external-tool | Amber |
| Retire an approved story in a re-cut | write-workspace-draft: set `superseded` with a link to its replacement | Green |

Nothing is deleted. The skill never edits the PRD: a gap or a clash in it goes to its owner, or back to `grill-me`.

Four modes, in [the story standard](references/story-standard.md): cut, groom, re-cut, and after a PRD change.

## Workflow

1. **Read the PRD and its state.** Read the PRD, its grill record, decisions, model and designs, and any stories already linked. Run [the PRD size check](../write-prd/scripts/check-prd-size.mjs) on it: if it fails, stop and offer `grill-me` to cut the release, because stories cut from an oversized PRD inherit its size. If the grill record is missing or has an open branch, say so and offer `grill-me`. Name the story owner and the tester, both people. If the PRD names no tester, ask who tests. Done when the plan names the PRD, its release, both people and any source not found.
2. **Cut.** Start with the walking skeleton, then try the cuts in the story standard. Each story passes its four tests and is S or M. Where a metric needs a count that no rule asks for, give the count to a story or say in the cut who reads it by hand. Done when every PRD rule, scope line and metric has a home, and no behaviour is in two.
3. **Show the cut.** One table: number, title, size, what a person can now do, the PRD rules it covers, confidence, and the old ids it replaces in a re-cut. Ask an engineer to size the cut, and record the days beside the PRD's estimate: a sum that misses the PRD's date goes to the person before any story is drafted. Under it, any rule no story covers and any two sources that disagree. Done when the person approves the cut; under `run-the-line`, when the cut is in the run record.
4. **Draft each story.** Write [the story contract](references/story-contract.md)'s parts and the [build brief](references/build-brief.md), 700 words at most in all. State each behaviour in plain words and cite its rule; never quote the rule. Give each file the next free `STORY-n` and frontmatter per `standards/artifact-frontmatter.md`: `type: story`, `station: stories`, a person as `owner`, the PRD first in `links`, `graded: none`. Then run `scripts/count-words.mjs` and `scripts/check-set.mjs` on the stories folder, with `--release n` where stories are held for later. A story over the limit is split or loses what repeats the PRD. Seven criteria is about what 700 words hold. Done when both exit 0.
5. **Source-check each story once.** On a cut or a re-cut, start one fresh sub-agent per story with the story and the PRD, as [the source check](references/source-check.md) sets out. Fix what it finds once, then run both scripts again. Done when every fail is fixed or is an open question with an owner and a date.
6. **Write and link.** Write the stories through the ideas adapter too where the workspace keeps work in a tracker, and add the track-record row. Done when every link resolves and the row is written.
7. **Grade and hand on.** Run the workspace check, then hand the set to `verify-before-send` as a separate pass that sees only the stories, the PRD, the station's `done_when`, this definition of done and the run's `source-check.md`. Fix what it finds and set `graded: pass`. Offer `story-to-tests`, then `stories-to-build`. A correction the owner makes goes to `log-correction`. Done when the grade is pass.

Split work: several PRDs in one run get one sub-agent each for steps 1 to 4, with the cuts merged for step 3. Without sub-agents, work each PRD in turn, and mark step 5's lists `source check ran in the same context`.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

Every story:

- Is 700 words or fewer in total, and S or M.
- Has a title that is verb first, four to ten words, one outcome; and a one-sentence story line naming a panel persona, or a role the PRD names, marked `not a panel persona`.
- Has three to eight tagged Given/When/Then criteria, each citing its PRD rule, with at least one unhappy path.
- Has an examples table: each row names its criterion and its source, invented values are marked `illustrative`, and the boundary rows that apply are there.
- Says a thing once: no quoted rules, no part that repeats another. Screen words are quoted in full, in one criterion.
- Has out-of-scope lines that name where each thing went, and open questions with an owner and a date.
- Has a build brief with its five parts, one end-to-end test at most, and people named to approve the tests.
- Was source-checked by a fresh reader, or is marked `source check ran in the same context`.

The set: every PRD rule is in a story, no behaviour is in two, no story contradicts the PRD, and the first story stands on its own. Both scripts and the workspace check exit 0, and the house voice holds.

## Output contract

The cut is a call about how the work should flow:

- **Baseline**: the PRD as it is today: its rules, and the stories already linked.
- **Trade-off**: what the first release gives up by shipping the walking skeleton first.
- **Confidence**: for each story, how sure the skill is of its size and that it stands alone, and what would change that.
- **Check date**: when the last story is built, or 30 days after the first starts, whichever comes first. If an open question holds the first story, 30 days after that question is due. Read: stories finished against planned, days in progress, and stories split or re-cut.

One row in `record/track-record.md`: date, `prd-to-stories`, the PRD id, the cut as a count by size (`6 stories: 4 S, 2 M`), the confidence, the check date and what is read on it, and outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

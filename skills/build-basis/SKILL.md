---
name: build-basis
description: >-
  Step in story-to-tests: lists every promise a story and its PRD make, each claim quoted, shown
  or derived from a dated source, with the conflicts and silences between sources. Use for "build the
  basis for STORY-001", "list the claims in this story", "what does this story promise". Do NOT use to
  find a story's gaps (check-basis), to write test scenarios (write-scenarios) or to run the whole
  chain (story-to-tests).
license: Apache-2.0
metadata:
  tier: step
  stage: deliver
  station: "10"
  status: new
  tested-on: claude-opus
user-invocable: false
---

# Build basis

## What it is

The first step of `story-to-tests`. It writes down every promise a story makes, each claim with the source it came from and the version of that source. It does the reading a tester does before writing a single test: the story whole, the PRD rules behind it, the screens it links. A claim missed here is a test nobody writes.

The one principle: **surface and date, never settle.** Where two sources disagree, or none says what happens, the basis lists each version with its source and one question, and moves on. Settling it here would hide a decision inside a test, where nobody who owns the story would see it.

## The map

| Reads | Writes |
|---|---|
| The story whole: criteria, examples table, build brief, Out of scope, open questions, links | `tests/STORY-n-basis.md`: its frontmatter, Sources and versions, Basis and Not covered, in the [basis format](references/basis-format.md) |
| The PRD sections the story cites, and every Rules section and who may change it table in full, cited or not | |
| Decisions the story cites; the grill record; `context/glossary.md` for terms the criteria lean on | |
| Screens it links in `designs/PRD-n/`, read as first-class inputs, screenshots included | |
| `models/`: rules the story cites, and invariants in reach of each criterion | |

Everything is read through the docs adapter, files by default. It never reads comments, code or build output, because a claim taken from the build tests the build against itself.

## Mode

| Action | Class | Light |
|---|---|---|
| Write the basis parts of a draft `tests/STORY-n-basis.md` | write-workspace-draft | Green |
| Change a test basis a person approved | amend-approved-artifact | Amber: show before and after, and wait |
| Anything else | not this step | |

The basis is written once, in the tests file. The run folder holds no copy, because two copies drift apart.

The step never edits the story, the PRD or another story's test file. A fault it finds in them goes into the basis as a conflict, a silence or a story part missing, for `check-basis` and the story owner.

## Workflow

1. **Gather the sources and their versions.** Open each source listed in the map. Record each one's version: its last commit (`git log -1 --format=%h -- <path>`), so a later check can see a source changed under the basis. A source with edits not yet committed, or in no git repository, takes its frontmatter `updated` date instead: `updated 2027-03-24, uncommitted`. A source that cannot be read is named with the reason and never skipped quietly. Done when the sources table lists every source with a version or a reason.
2. **Show the outline.** Count the criteria, example rows, brief lines, uncited rules and screens, and say which claim groups the basis will hold. In the chain, the outline opens the Basis part; run alone, show it and wait for the person. Done when the outline is written.
3. **List the story's claims.** Each criterion is a claim carrying its tag, split where one quote carries only part of it. Each example row is a worked value, kept exactly, with its row id; check its arithmetic against its criterion, and mark which values are illustrative and whether each is an input or an expected value. In the build brief, Must hold lines and each first test's "Fails if" are breakable claims, and first tests that state behaviour are claims. Do not touch lines and Out of scope go to Not covered, with where each went. Done when every criterion, row and brief line has a claim or a Not covered line.
4. **Add the claims in reach.** Read every PRD rule and every who may change it row. A rule the story cites is already a claim. An uncited rule that touches a criterion becomes a claim marked `uncited`, because the build must still keep it. Add what each linked screen shows without words, as `shown` claims, and each model invariant in reach of a criterion. Done when every rule and row has been read against every criterion.
5. **Mark each claim.** Give each claim its kind and its marks as the [basis format](references/basis-format.md) sets out: quoted, shown or derived; critical for money, permission or what leaves the product; breakable for a never line, a limit, a permission or a refusal. Done when every claim has a kind and its marks.
6. **Find conflicts and silences.** A conflict is two sources that say different things. A silence is a criterion where nothing says what happens to money, quantities, other records or what leaves the product. List each with every version and its source, one question, and whether its consequence is high. Done when each has a question and a consequence.
7. **Check and hand back.** Check the file against the definition of done, then hand it to `check-basis`, which `story-to-tests` runs in a clean context. Done when the file exists and passes the definition of done.

**Revising from a check report.** Rebuild only the items the report lists. The report points; it never counts as a source. For each item, quote the source that settles it. A stale claim is redone against the current source, and the new version is recorded. An item no source settles stays a conflict. Number new claims after the last one, and never renumber, because the report and later steps cite the ids.

Split work: one doer per group of stories, as [the chain](../story-to-tests/references/chain.md) sets out. Run alone without sub-agents, stories are built one after another.

## Definition of done

- Every source is listed with its version, or named with the reason it could not be read.
- Every criterion, example row and brief line has a claim or a Not covered line.
- Every PRD rule and who may change it row has been read against every criterion, and every uncited rule that touches one is a claim marked `uncited`.
- Every claim has one kind; every quote is word for word, 25 words at most, and carries the whole claim.
- Every example row's arithmetic is checked, and every illustrative value is marked input or expected.
- Every conflict and silence lists each version with its source, one question and its consequence.
- Nothing is settled: no conflict is resolved, no value invented.
- The story, the PRD and other stories' test files are unchanged, and the run folder holds no copy of the basis.

## Output contract

Makes no call of its own: it lists and marks what the sources say, and the consequence marks feed the call `story-to-tests` makes in its hand-off.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

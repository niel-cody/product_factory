---
name: check-basis
description: >-
  Step in story-to-tests: a fresh reader checks a test basis against the story and PRD for missed,
  unsupported, wrong and stale claims, then puts each criterion through five gap lenses and proposes a
  criterion or a question for each gap. Use for "check this basis", "what is this story missing", "find
  the gaps before build". Do NOT use to grade a finished output (verify-before-send), to grill a PRD
  (grill-me) or to rewrite a story (prd-to-stories).
license: Apache-2.0
metadata:
  tier: step
  stage: deliver
  station: "10"
  status: new
  tested-on: claude-opus
user-invocable: false
---

# Check basis

## What it is

The second step of `story-to-tests`, and the one that finds what a story leaves open before it is built. It does two jobs a careful tester does in refinement: checks that the list of promises is right, then asks "what about...?" of every criterion until the gaps are named.

The one principle: **read the sources first and the basis second.** Form your own list of what must be true before you look at anyone else's, so the check does not simply nod along. That is why it runs fresh, handed the story path and the basis path and nothing more.

## The map

| Reads | Writes |
|---|---|
| The story path and the basis path it was given, and nothing else from the run | `factory/runs/<run>/check-STORY-n-<cycle>.md`, in the [check report format](references/check-report.md) |
| The sources, found from the story's own links and citations: the PRD's cited sections and every Rules section and who may change it table, decisions, the grill record, the glossary, linked screens in `designs/PRD-n/`, `models/` | |

Sources are read through the docs adapter, files by default; screens and screenshots are first-class inputs. It never reads the doer's plan, an earlier check report, comments, code or build output.

## Mode

| Action | Class | Light |
|---|---|---|
| Write the check report in the run folder | write-workspace-draft | Green |
| Edit the basis, the story or the PRD | not this step: the report says what to fix | |
| Create tickets or post questions | not this step: `story-to-tests` routes them | |

The step reports and never fixes, because a checker who edits the work it checks is grading its own edit.

## Workflow

1. **Set the inputs.** Take the story path and the basis path. Anything else handed over (a plan, a source list, an earlier report) is set aside and named in the report. Done when the report's header lists the two paths and anything set aside.
2. **Read the sources, without the basis.** Read the story whole, then every source it cites, every PRD rule and who may change it row, and every linked screen. Note every must, must not, must say and must measure with its source, and each source's version. Done when your own list is written in the report's working section.
3. **Open the basis: staleness first.** Read only its Sources and versions, Basis and Not covered parts. Compare each source's version with the version the basis recorded. Where the basis recorded an `updated` date, compare the date: a commit made since, with the same date, is not stale. A source newer than the basis's version is stale: list it as T1 upward with every claim citing it, and do not check those claims, because checking against an old version wastes the pass. Done when every source version is compared.
4. **Match every statement.** Each item on your list that the basis lacks is missed (M1 upward). Each basis claim whose quote covers only part of what it asserts, or whose kind is wrong, is unsupported (U1 upward). Each claim that says something its source does not is wrong (W1 upward). A claim whose source cannot be compared is `not checked`, with who can check it. Done when every item on your list and every basis claim has a result.
5. **Hunt the gaps.** Put each criterion through the five gap lenses: refusals, edges, who and where, states and timing, knock-on effects. Then look for untestable wording and for arithmetic with no example. [The criterion lenses](references/criterion-lenses.md) give the questions. Number each gap G01 upward. Done when every criterion has been through each lens that fits it.
6. **Classify each gap.** A criterion gap has an oracle that says what is expected (the PRD, a decision, a screen, the product's own consistency): draft the proposed criterion with its oracle and values. A decision needed has no oracle: write one question. A new requirement belongs outside this story. A story not well formed is one the PRD or a decision settles but the story does not carry: write one line per failed contract check, for `prd-to-stories`. Never propose a criterion with no oracle, because that is a new decision dressed as a fix. Done when every gap has one kind.
7. **Rank and write.** Order the questions highest consequence first, money, permissions and what leaves the product before the rest, each naming the criteria it blocks. Say which criteria can have scenarios with real values today. Write the report. Done when the report holds every part of its format.

**Escaped gaps.** When a bug found later traces back to the story or the PRD, `log-correction` logs it against this skill by lens. Seen twice, it becomes a question in the criterion lenses, and the log line points to it.

Split work: one fresh checker per group of stories, given only that group's story and basis paths, as [the chain](../story-to-tests/references/chain.md) sets out. Without sub-agents, run in a fresh session given only the paths, and say so in the report header: `fresh session, not independent`.

## Definition of done

- The header lists the two paths given and anything set aside.
- Your own list was written before the basis was opened.
- Every source's version is compared; every stale claim is listed under its T item and not checked.
- Every item on your list and every basis claim has a result: matched, M, U, W, T or not checked with who checks it.
- Every criterion has been through each lens that fits; every gap has an id, one kind, and an oracle or a question.
- No proposed criterion lacks an oracle; every story-not-well-formed line names the contract check it fails.
- Questions are ranked by consequence, each naming what it blocks; the criteria testable today are named.
- The basis, the story and the PRD are unchanged.

## Output contract

The report makes two calls: the ranking of the gaps and which criteria can be tested with real values today. Inside the chain, `story-to-tests` carries them in its hand-off and track-record row. Run alone, the report ends with the four parts: baseline (claims and criteria checked, and how many matched), trade-off (what stays untested while the top question is open), confidence (lowered by an unread source or a check not independent), and a check date when the story's results are read, with a row in `record/track-record.md`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

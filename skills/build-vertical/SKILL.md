---
name: build-vertical
description: >-
  Writes an industry starter for a field none of the shipped ones cover: who buys and uses, segments, risks and rules, metrics and vocabulary, each cited, dated and checked. Use for "there's no starter for my industry", "teach the factory about logistics", "set it up for my sector", "what rules apply in our field". Do NOT use to research one idea (research-brief), to review one PRD's risks (risk-register) or for users (build-personas).
license: Apache-2.0
metadata:
  tier: job
  stage: context
  station: "context"
  status: new
  tested-on: claude-opus
---

# Build a vertical

## What it is

Five short files that tell every other skill what an industry cares about: its people, segments, rules, metrics and words. It speeds up the first month in a new field, when a product person does not know what they have not asked.

The one principle: **delete what you cannot confirm.** A wrong date in a rules table gets trusted because it is in a table. When [the education starter was checked](../../examples/waypoint/factory/runs/RUN-2027-04-06-3/starter-checks.md), a second look fixed five of its nine rules, and a separate agent then fixed two that had passed. So every rule is checked twice, the second time only for what has changed.

## The map

| Reads | Writes |
|---|---|
| The starters in `../../verticals/`: the nearest one for shape, and to be sure none fits | `verticals/<name>/`: README, segments, risks, metrics, vocabulary |
| `context/`, `signals/` and `.factory/config.yaml` in the person's workspace | The interview log, the check table and the outputs in the run folder |
| Public sources on the web: regulators, statute sites, standards bodies, published definitions | `vertical: <name>` in `.factory/config.yaml`, once the person agrees |

If the factory folder is read-only, write to `verticals/<name>/` in the person's workspace. Nothing private goes in a starter: no company, customer or figure from the workspace, because it may be shared.

## Mode

- **Green, write-workspace-draft:** the interview log, the drafts and the check table.
- **Amber, amend-approved-artifact:** changing the config, or a starter already in use.
- **Red, publish-or-send:** offering it back to the factory as a pull request. You prepare it; the person sends it.

A starter is not legal advice, and each `risks.md` says so.

## Workflow

1. **Check that none fits.** Read the README of each starter. If one covers most of the field, offer to extend it or use two. Done when the nearest is named with what it lacks.
2. **Interview the person.** Use [the interview engine](../grill-me/references/interview-engine.md) with the branches in [the starter guide](references/starter-guide.md). Eight questions at most, and fewer where the workspace answers. Done when the field, its countries and its worst day are known.
3. **Show the outline.** The name, who it covers and who it does not, the countries, and the rules and metrics you will look for. Go on unless the person changes it.
4. **Research the rules and the metrics.** Use the method of `research-brief`, one search per rule and country, primary sources first. For each rule find its trigger, what it asks, its date and its state: in force, passed but not yet in force, or proposed. Done when each has a source or is dropped.
5. **Draft the five files** in the shape the guide gives. Cite every rule and every definition, name its country, and date each file. Traps and axes are our reasoning, and say so. Done when `node scripts/check-starter.mjs <folder>`, run from this skill's folder, passes.
6. **Send in a fresh checker.** A sub-agent that did not write the rows gets each rule, its source and one task: find anything later that changes it, such as a delay, a repeal, a new law beside it, a new threshold or a court ruling. Without sub-agents, do it as a second pass with new searches, and say in `risks.md` that the writer checked their own work. The checker also reads that each row says what the rule asks, because a date is not a duty. Log each row as held, fixed or cut in `checks.md`, and log any later check there too, saying who made it, so the record and the starter agree. Done when every row is marked.
7. **Cut.** Delete every line you could not confirm, and do not soften it to "may". Then ask of each line left: which decision would go differently because of this? No answer, no line. Done when the script passes again.
8. **Try it.** Take one real idea or PRD in this field and list what the starter would make the person ask that they had not, in the countries they sell in. If that is nothing, the starter is too general: go back to step 2. Done when at least three questions are listed, or the gap is reported.
9. **Hand over.** Give the four parts of the output contract, written at the end of `checks.md`, then the path, the count of rows held, fixed and cut, what you could not open, and the first rule to check with a lawyer. Offer to set it in the config, and to prepare a pull request. Done when the person has chosen.

Read the rules again every six months, or before a PRD leans on one: the dates move more than the rules. The track-record row carries that date, so `check-factory` asks for it.

## Definition of done

- Five files with the same headings as the shipped starters; each 60 lines and 600 words or fewer; the script passes.
- Every rule has a country, a trigger, what it asks and a public source, primary where one exists.
- Every metric says what is counted, over what, and its trap.
- `risks.md` says how it was checked, by whom, and that a lawyer should confirm it.
- Every rule was checked twice, with the result in `checks.md`.
- No company, product or private figure appears.

## Output contract

A starter makes no recommendation. The hand-over makes one claim, that it is fit to start from: **baseline**, the nearest starter and what it lacked; **trade-off**, the countries and rules left out; **confidence**, a band that is never high while the source pages could not be opened; **check date**, six months on, when each rule's date is read again. One row goes in `record/track-record.md`.

## Teach notes

See [teach notes](references/teach.md).

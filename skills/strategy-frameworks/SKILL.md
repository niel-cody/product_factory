---
name: strategy-frameworks
description: >-
  Turns a big strategic question into an argument: splits it into parts, applies one or two well-known frameworks using sourced facts only, and ends on one claim with what would prove it wrong. Use for "where should we play next", "why is this stuck", "how attractive is this market", "run a five forces". Do NOT use to score one idea (idea-to-verdict), watch rivals (competitor-watch) or gather evidence (research-brief).
license: Apache-2.0
metadata:
  tier: job
  stage: discover
  station: "any"
  status: new
  tested-on: claude-opus
---

# Strategy frameworks

## What it is

A page that answers a "where", "why" or "which way" question with an argument someone can disagree with. It speeds up the thinking before a strategy session, when everyone has a framework and nobody has a claim.

The one principle: **a framework is a way to look, not an answer.** A filled grid that ends in no claim is unfinished, and a cell filled by guesswork hides the very gap it was meant to show. So an empty cell stays empty and says what would fill it.

## The map

| Reads | Writes |
|---|---|
| `context/` (strategy, brief, segments), `decisions/`, `record/metrics/`, `signals/`, `research/`, through the docs, ideas and metrics adapters | `research/RES-n-<slug>.md`, `type: research`, through the docs adapter |
| The vertical starter named in `.factory/config.yaml`, for definitions | One row in `record/track-record.md` |
| [The frameworks](references/frameworks.md): seven, each with its question, its parts and its trap | |

## Mode

- **Green, write-workspace-draft:** the page and its track-record row.
- **Amber, amend-approved-artifact:** any change to `context/strategy.md`. Show it before and after; the strategy's owner decides.
- **Amber, write-external-tool:** writing through any adapter other than files.
- **Red, publish-or-send:** sharing it outside the workspace.

## Workflow

1. **Frame the question.** One sentence, with who will act on the answer, by when, and the choices really open to them. "What is our strategy?" is not a question; "after the pilot, do we build for A or B?" is. Read `decisions/` first: a settled choice is a limit, not an option. Done when at least two answers are possible and someone could act on each.
2. **Break it into parts.** Two to four sub-questions that do not overlap and, together, settle it. Test each: if its answer could not change the main answer, drop it. Done when no part repeats another.
3. **Choose the frameworks.** One, or two that look at different things, picked from [the frameworks](references/frameworks.md) by the question each answers. If every option would land in the same cell, it is the wrong framework. Name the obvious one you did not use and why. If plain arithmetic settles it, use none and say so. Done when each chosen framework is tied to a sub-question.
4. **Show the plan**: question, parts, frameworks, and which cells the workspace can already fill. If fewer than half can be filled, say so and offer `research-brief` or `competitor-watch` first. Go on unless the person changes it.
5. **Fill the cells.** Sourced facts only, labelled as `standards/artifact-frontmatter.md` says. Never score out of five or ten: a made-up number looks like a measurement. An empty cell reads "Empty: <what would fill it>". Done when every cell has a source or says it is empty.
6. **Say what each one shows.** One line under each framework that begins "So what:", and that the table alone does not say. Recount the cells it rests on, and call a tie a tie. If you cannot write one, drop the framework. Done when each has its line.
7. **Check the sums.** Where a figure compares two choices, show the working, name what was joined from different periods or samples, and look for the count or unit (bookings, seats, money) that would favour the other choice. Re-read each quoted row at its source, dates included. If a source's own fields disagree, say so. Done when the strongest number against your answer is on the page.
8. **Write the claim.** One governing thought that answers the question in a sentence, two to four reasons that hold it up, each resting on the cells, then the best rival answer and what would prove the claim wrong, with a figure and a date. Put this first on the page, in the order [the page shape](references/frameworks.md) gives. Done when removing any one reason would weaken the claim.
9. **Hand on.** Check the page against the list below, send it to `verify-before-send`, then name one next step: `convene-council` to decide, `stakeholder-case` to bring people round, `research-brief` for the empty cell that matters most. Done when the grade is written.

## Definition of done

- The page is 700 words or fewer, tables included, and opens with the claim.
- Two frameworks at most, each credited to its originator, each with a "So what" line. The one left out is named.
- Every fact is labelled and sourced. No invented score, weight or market size.
- Empty cells are visible, and the one that matters most is named.
- The claim could be wrong: a figure and a date would show it.
- It says nothing that would be as true of another company with the names changed.

## Output contract

The claim is a call. The page ends with the **baseline** (where things stand, sourced), the **trade-off** (what the choice leaves undone), the **confidence** as a band, never above that of the weakest reason it needs, and the **check date** with what will be read. One row goes in `record/track-record.md`.

## Teach notes

See [teach notes](references/teach.md).

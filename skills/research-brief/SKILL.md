---
name: research-brief
description: >-
  Writes a research brief on an idea or topic from five perspectives, every claim cited and checked
  at its source, gaps named, and the brief linked from the idea. Trigger on "research this idea",
  "give me a researched brief on X", "what does the evidence say about", "look at this from every
  angle". Do NOT use to log new feedback; use feedback-to-idea. Do NOT use for a Go, Not yet or No
  call; use idea-to-verdict.
license: Apache-2.0
metadata:
  tier: job
  stage: discover
  station: "2"
  status: new
  tested-on: claude-opus
---

# Research brief

## What it is

A cited brief that looks at one idea or topic from five perspectives, maps where they disagree, checks every citation, and names what is still unknown. It speeds up the desk research a product person does before taking an idea to a review, and the research a team without a researcher never gets to.

**The one principle: every claim traces to a real source you have checked, or it is cut.** A brief with a confident, unchecked figure is worse than no brief, because the council will decide on it. Agreement between five lenses one agent wrote is a strong hypothesis, not independent proof, and the brief says so.

## The map

| Reads | Through |
|---|---|
| The idea (`ideas/IDEA-<n>`), or the topic the person names | the ideas adapter |
| The idea's sources and everything relevant in `signals/` and `record/metrics/` | files |
| Earlier briefs in `research/`, so you extend them rather than start cold | the docs adapter |
| `context/` (brief, strategy, segments, personas, glossary) and the vertical starter named in `.factory/config.yaml`, if one exists | files |
| Public sources on the web, where the agent can browse | the web |

| Writes | Through |
|---|---|
| `research/RES-<n>-<slug>.md`, the brief of record | the docs adapter |
| `research/RES-<n>-<slug>.html`, the same brief as one offline page, when the person wants HTML | the docs adapter |
| The idea's `links` and a line in its body pointing at the brief, or the exact change waiting in the run record | the ideas adapter |
| The pre-handover label audit, `factory/runs/RUN-<date>-<n>/audit.md` | files |
| One row in `record/track-record.md` | files |

Lens prompts and the return shape: [lenses](references/lenses.md). The brief's layout and statuses: [brief format](references/brief-format.md).

## Mode

- **Alone (Green, `write-workspace-draft`):** reading, web searching, writing the brief, and linking a draft idea to it.
- **Waits for a person (Amber):** linking an approved idea (`amend-approved-artifact`); writing through a docs or ideas adapter other than files (`write-external-tool`).
- **Red:** sharing the brief outside the workspace is `publish-or-send`. You hand it back; the person shares it.
- **Interviews stay human.** You propose who to talk to and what to ask; you never write up an interview that did not happen.

## Workflow

1. **Scope.** Find the idea (named, or the idea waiting at station research) and check it is graded pass. If it is not, stop and send it back to intake: research starts only on a passed idea, and the workspace check fails a brief that builds on one that is not. Read the idea, its sources, the context files and any earlier brief on the same problem. Write the research question in one line, the reader (the idea's owner and their role), and the decision it feeds. Done when question, reader, decision and prior work are written at the top of the draft.
2. **Show the outline.** The question, the five lenses (with any swap and why), where each lens will look, and what would count as enough. If you cannot browse, say now that external lenses will rest on workspace sources only. Done when the outline is shown, or recorded in the run when `run-the-line` called you.
3. **Run the five lenses.** One sub-agent per lens, all at once, each given the question, the outline and the workspace paths, returning the fixed shape in the lens file. Give each lens a budget of roughly ten tool calls and a hard limit of fifteen, so a single slow source never holds up the whole run. Without sub-agents, run the lenses one after another, finishing each return before starting the next so earlier lenses do not colour later ones. The brief then says plainly that one agent wrote the lenses in sequence, so their disagreement is weaker evidence than five separate runs would give. Write the five returns to the run folder's `lenses.md`, a test-result file the brief lists in `sources`, so the grader can trace every agreement and every "Supported by" to them. A return is a record of what the lens found: a rework never edits it to fit the brief. If a return is wrong, rerun that lens and keep both, saying why. Done when five returns are in, each point with a source and date.
4. **Map the clashes.** From the five returns only: where lenses directly disagree, which evidence is strongest and weakest, the one question that would settle the biggest clash, what every lens agrees on, and what no lens covered (the missing sixth perspective). A point counts as agreed only when every return makes it; if fewer do, name the lenses that do. Before calling something the blind spot, search every return for it: a point any lens touched is not blind. Done when all five parts are written, each agreement traced to the returns that make it.
5. **Draft the brief.** Answer first, then findings ranked by how reliable their evidence is, each labelled `[E: source]`, `[I]` or `[A]` and marked with the lenses that support or challenge it, naming only lenses whose return makes that point. Words the workspace glossary defines keep its meaning. Then the clashes, the gaps with how to close each (who to ask, what to measure), what this means for the idea's hypothesis, and the claim safety guide. Use the lens file's reliability scale and no other. Done when every claim carries a label.
6. **Check every citation.** List the claim clusters: claims that rest on the same point in one source, so one file may give several. Split them into four to six batches and give each to a sub-agent (or work through them in sequence) to find the primary source and mark each cluster `confirmed`, `corrected`, `unverified` or `false`. A workspace summary of a source you cannot open is `unverified`, not primary. Fix wrong figures, demote what is thin, cut what is false, mark "(unverified)" on every line that draws on an unverified cluster, recount from the signals themselves every count of people or messages a finding rests on (a lens return may have missed one, and the count sets the reliability), and write the tally, one count per cluster. Done when every cluster row has a status and the tally is true.
7. **Link, audit and grade.** Link the idea to the brief. If the idea is locked because it is under grading, write the exact link change in the run record as waiting, and apply it once the grade is in. Before handover, audit every evidence label against the file it cites and log each changed line in the run's `audit.md`, as the [output contract](../../standards/output-contract.md) sets out. Check the brief against the definition of done, then hand it to `verify-before-send` with the station's `done_when`. On a fail, the rework is a new run, as [run-the-line's run record](../run-the-line/references/run-record.md) sets out; a second fail stops and asks the person. Done when the brief is with the grader; the line, not you, waits for the grade line to read pass.
8. **Hand back.** Give the path, the tally, the one finding every lens agrees on, the gap that matters most, and the next step: `idea-to-verdict` when the evidence is enough to decide, or the named interviews and measures when it is not. Write the track record row. Done when the row exists.

## Definition of done

- The idea was graded pass before research started.
- Five lenses ran, their returns are in the run's `lenses.md` and listed in `sources`; any swap is named with its reason; the brief says the panel is agent-built, and if one agent wrote the lenses in sequence, that their disagreement is weaker evidence.
- Every claim is labelled, every `[E]` points at a source that exists, and every claim cluster has a check status.
- Every evidence label was audited against its cited file before handover, with changed lines logged in `audit.md`.
- One reliability scale, the lens file's, is used throughout.
- No source in the brief is `false`; every `unverified` claim is marked as such where it appears.
- The clashes, the agreement, the blind spot and the settling question are written down, and each clash was read back against the returns of the lenses it names.
- Gaps are named, each with a way to close it.
- The brief says whether web sources were searched.
- Frontmatter meets the standard, `evidence` matches the labels, and the idea links to the brief, or the exact link change waits in the run record while the idea is under grading.
- The brief went to `verify-before-send`.

## Output contract

The brief makes one call: whether the evidence supports, mixes or weakens the idea's hypothesis. Its "What this means for the idea" section and the track record row carry:

- **Baseline:** what was known before: the idea's source count, evidence share and strength, the strength named as the idea's own rating in words ("the idea rated its own evidence 1 of 5, one source"), never as a bare number beside a reliability score.
- **Trade-off:** what the brief did not cover and what deciding without it risks.
- **Confidence:** a band, from the reliability of the findings it rests on, and the gap that would change it most.
- **Check date:** the verdict date if one is set, otherwise 30 days on, when the named gaps should be closed.

## Teach notes

What each step does, why it matters, and what a strong product person watches for: [teach notes](references/teach.md).

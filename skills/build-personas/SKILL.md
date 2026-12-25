---
name: build-personas
description: >-
  Builds evidence-based personas: segments the market as a grid, labels every line evidence,
  inference or assumption, tests for distinctness, realism and safety, and derives the
  panel, test personas, buyer and blocker seats and an anti-persona. Use for "build our
  personas", "who are our users", "turn these interviews into personas", "refresh the
  personas". Do NOT use for set-up (start-here) or a panel's verdict on a design
  (user-panel-review).
license: Apache-2.0
metadata:
  tier: job
  stage: context
  station: "context"
  status: new
  tested-on: claude-opus
---

# Build personas

## What it is

Personas you can trust: built from evidence, labelled line by line, tested before use, and kept current. It speeds up the persona workshop and the research read-out that most teams run once and never revisit. The principle: **a persona is only as good as the evidence under each line**, so every line says how it is known, and a persona under 60% evidence is a proto-persona everywhere it appears.

| Mode | Starts from | Result |
|---|---|---|
| Synthesis | Notes, transcripts, tickets, reviews, survey CSVs in `signals/` | Evidence-based personas, each line linked to its signal |
| Interview | The person's own knowledge, drawn out with the `grill-me` [interview engine](../grill-me/references/interview-engine.md) | Proto-personas marked as hypotheses, each with a validation plan |
| Import | Existing persona documents | The same personas in the standard template, with gaps listed |

Modes mix: synthesis where signals reach, interview for the cells they do not.

## The map

- **Reads:** `signals/`; `context/product-brief.md` and `strategy.md`; any existing `context/segments.md` and `context/personas/`; the vertical starter's `segments.md`, if one exists (the folder named by `vertical` in `.factory/config.yaml`, under `../../verticals/`); otherwise propose the axes from the signals; `decisions/` for a recent real decision to test against, or a call in the strategy when `decisions/` is empty.
- **Writes:** `context/segments.md`, `context/personas/<slug>.md` for every persona, seat, test persona and the anti-persona, and `context/personas/README.md` (roster and grid). Through the docs adapter, files by default. Each file follows `standards/artifact-frontmatter.md` with `type: persona` (or `context` for the two index files), ids `PER-001` onwards, and the extra fields in [persona-template.md](references/persona-template.md): `set`, `proto`, `cell`, `last_validated`, `evidence_count`.
- **Run files:** test results and the label audit go in the run folder, `factory/runs/<run>/`: `calibration.md`, `safety-scan.md` and `audit.md`. They are outputs, so the README and the personas may cite them. Realism corrections go in [corrections.md](references/corrections.md) in the person's install, where `check-factory` reads them.
- **Station:** every artifact this skill writes carries station `context`. The line has no entry for it, because context is set up before the line starts, so its done-when is this skill's Definition of done.

## Mode

| Action | Class | Light |
|---|---|---|
| Draft or redraft personas, segments and the README in the workspace | write-workspace-draft | Green |
| Change an approved persona, merge two personas, apply a contradiction | amend-approved-artifact | Amber |
| Write personas to a docs adapter other than files | write-external-tool | Amber |
| Contact anyone on the validation plan, or share personas outside the workspace | publish-or-send | Red |
| Remove a persona | delete | Red |

Never remove a persona: set `status: retired`, or `superseded` with a link to the one that replaced it, so councils that quoted it still resolve. The validation plan names who to talk to; the person makes contact, because reaching real people is theirs to do.

## Workflow

1. **Find the material and pick the mode.** List the signal files and count the distinct people in them; check for existing persona documents and an existing panel. Done when the mode (or mix) is named with the reason and the file list, and the person has agreed. If a panel already exists, go to step 9.
2. **Segment first.** Propose three to five axes that really divide the market: an axis counts only if people at opposite ends would need different things. Start from the vertical starter's axes, if one exists; otherwise propose the axes from the signals. Test each axis against the signals and drop any they never split on. For a two-sided product, the axes table gives each axis one row per side of the market; an axis with no row for one side says why, with its evidence, not a bare `[I]`. Draw the grid: the two axes that change needs most as rows and columns, the rest as positions; for a two-sided product a row may join side and scale ("a guide working alone", "an organiser booking for a group"). Each cell gets one of three marks: covered, gap that matters, or not a target. A gap with low stakes is "not a target", with the reason, which may point at a "will not do" line in the strategy. Done when `context/segments.md` follows [readme-format.md](references/readme-format.md) and the person has agreed the axes.
3. **Outline the roster.** List the proposed personas before writing any: a role-led name, the grid cell, the mode, the signal files behind it, and the expected evidence share. Add the buyer and blocker seats (who pays, who signs, who can say no) and one anti-persona (who the product is deliberately not for). For one early idea, a small panel is enough: one or two personas who have the problem, and the anti-persona. The README then lists the seats and tests skipped, and says a council that sits on them stays at low confidence. Done when the person has confirmed the roster.
4. **Write each persona.** Fill [persona-template.md](references/persona-template.md) section by section and keep to its rules on titles, quotes, composites and answers. Label every claim `[E: path]`, `[I]` or `[A]`; a line with no signal behind it is `[A]`, never `[E]`. Change log lines and validation plan items are metadata and carry no label. Quote only from signals, word for word, stripped of names, places, employers and any figure that would identify someone. In synthesis, each persona draws on at least two different people, listed one source per line under "Built from": one person is a portrait; one where more than half the `[E]` labels trace to one person is a proto-persona whatever its share. Compute `evidence` from the labels, and again after every relabel; under 0.60 set `proto: true` and start the title and heading "Proto-persona:". Test cards follow [test-personas.md](references/test-personas.md) and are exempt from the 0.60 bar. Done when every claim carries a label and the frontmatter is complete.
5. **Add validation plans.** Every proto-persona and every gap that matters gets a plan: who to talk to (role and cell, at least three people), where to find them, five questions about past behaviour, and what answer would confirm or kill each key assumption. Done when no proto-persona or gap lacks a plan.
6. **Import, if importing.** Map each existing document into the template. Its lines are `[E: <the document>]` only where the document cites its own research; otherwise `[A]`. Done when every imported persona lists its empty template sections as gaps.
7. **Test before use.** *Distinct:* each persona answers the five [calibration questions](references/calibration.md) in character, and a separate pass marks each pair same or different; two that answer alike on four of five are proposed for a merge. *Realistic:* the person reads three in-character answers to a recent real decision (a call in the strategy counts when `decisions/` is empty) and marks each "sounds right" or "off"; each "off" is a correction, fixed and logged in the workspace's record. *Safe:* scan every file for names, contact details, employers, exact places and unique figures (a firm's team size is banded; a booking's party size is not a person's attribute), and confirm each persona is a composite. Done when the results sit in `calibration.md` and `safety-scan.md` in the run folder and are summed up in the README.
8. **Derive the four sets.** The user panel (the personas that pass step 7); test personas from [test-personas.md](references/test-personas.md), each grounded in a panel persona; the buyer and blocker seats; the anti-persona. Write the README to [readme-format.md](references/readme-format.md). Done when the roster, the grid with its gaps, and all four sets are in the README.
9. **Keep current.** For an existing panel, read signals newer than each persona's `last_validated` and check them against it. A contradiction becomes a proposed change in the README with its evidence, applied only when the person agrees. Confirming evidence updates `last_validated` and `evidence_count`. Flag any persona past 90 days, which `check-factory` also does. Done when every new signal is matched, proposed or noted as irrelevant.
10. **Audit every label before handover.** Take the files one at a time, with each file they cite open. For every `[E]` line, copy into the run folder's `audit.md` the words of the cited file that back it. Any word the line adds that those words do not hold (a pronoun, a place, a number, a qualifier such as "most" or "working") fails it, and so does a line whose backing is itself labelled `[I]` or `[A]` in its file. A quote matches its file word for word; no label cites a run's `input.md`. List what has no label (`node scripts/check-workspace.mjs <workspace> --unlabelled <file>`). Relabel what fails, recompute the share (proto status follows it, and a persona within 0.05 of the line is audited first), and log each change, before and after with the reason. The rule is in `standards/output-contract.md`. Done when every `[E]` line has its backing words in `audit.md`.

**Splitting the work.** Where the client has sub-agents, write one persona per sub-agent (step 4), given only the template and that cell's signals; answer the calibration questions with one sub-agent per persona (step 7), each seeing only its own file, so answers cannot converge by contagion; and give the answers alone to one more sub-agent for the same or different marks. Without sub-agents, run the same passes in sequence and set each persona aside before the next, say in the README that the distinct test is not independent, and stop for the person to run the marks in a separate session, as [calibration.md](references/calibration.md) says.

## Definition of done

- Three to five axes in `context/segments.md`, one row per side of the market for a two-sided product; every cell marked covered, gap that matters, or not a target, and no other mark.
- Every persona follows the template; every claim labelled; `evidence` recomputed after the last relabel and matching the labels.
- Every panel, seat and anti persona under 0.60 is `proto: true`, says so in its title and heading, and has a validation plan; so does every gap that matters. Test cards follow their own reference.
- Every title is 65 characters or fewer, prefix included, and reads the same in the frontmatter, the H1 and the README.
- Calibration done with marks from a separate pass, merges proposed; realism marks recorded; the safety scan clean; every persona a composite with its "Built from" list. Results in the run folder's `calibration.md` and `safety-scan.md`, and the README's test-age assumption names every rework and edit since they ran.
- Every evidence label audited against its cited file, with the changes in `audit.md`.
- The README holds the roster, the grid, the user panel, the test personas, the buyer and blocker seats, and exactly one anti-persona.
- Every persona has `last_validated`, `evidence_count` and a person as owner; no persona was removed.

Then hand the files to `verify-before-send` as the grader, with the signals as sources.

## Output contract

The README's call is which gap or proto-persona matters most and the validation that would close it. It carries the **baseline** (the panel's evidence share and the proto count), the **trade-off** (what the team decides on guesses until then), a **confidence** in the call itself (that this is the gap that matters most) and what would change it, and a **check date** when the top validation plan should be done, at most 90 days on. Write one row to `record/track-record.md` per run.

## Teach notes

See [teach.md](references/teach.md): per step, what it did, why it matters, and what a strong product person watches for.

---
name: write-prd
description: >-
  Writes a PRD from a groomed idea, a research brief or a problem statement: problem, users from the
  persona panel, goals and success metrics with baselines, scope and non-scope, rules and open questions,
  with a test and a kill signal for every stage. Use for "write the PRD", "draft the spec for this idea",
  "turn IDEA-002 into a PRD". Do NOT use to pressure-test a PRD (grill-me) or to cut one into stories
  (prd-to-stories).
license: Apache-2.0
metadata:
  tier: job
  stage: define
  station: "4"
  status: new
  tested-on: claude-opus
---

# Write PRD

## What it is

Writes the PRD for one idea: the short, decision-led document the team grills, designs from and cuts into stories. It speeds up the first draft of the spec, the one a product person usually writes alone the night before the review.

The one principle: **a PRD is a set of bets, so every bet says how it will be tested and what would kill it.** The Why carries what we believe, the evidence, the test and the kill signal at each stage, not only after launch, because a bet first checked at launch is checked too late to change.

A PRD names one release: the smallest set of people and behaviour that tests the headline bet. A team reads it in ten minutes, or it does not get read.

## The map

| Reads | Writes |
|---|---|
| The idea (`ideas/IDEA-n`), its verdict (`decisions/DEC-n`) and research (`research/RES-n`), through the ideas and docs adapters | `prds/PRD-n-<slug>.md`, status `draft`, through the docs adapter |
| `context/`: product brief, strategy, glossary, segments, `personas/` and its README | The PRD id in the idea's `links` |
| Neighbouring PRDs in `prds/`, models in `models/`, exports in `record/metrics/` | One row in `record/track-record.md` |
| The vertical starter named in `.factory/config.yaml`, if one exists: `verticals/<name>/risks.md` and `metrics.md`. Otherwise (`custom` or no folder), the strategy and the signals | |
| The files in `signals/` that the idea and research cite | |

When the docs adapter's tool is not reachable, write the file in `prds/` and say so.

## Mode

| Action | Class | Light |
|---|---|---|
| Write or redraft the PRD while it is `draft` or `in-review` | write-workspace-draft | Green |
| Add the PRD id to the idea's links, with a change log line on the idea | write-workspace-draft (amend-approved-artifact if the idea is approved) | Green (Amber) |
| Change a PRD a person has approved | amend-approved-artifact | Amber: show the change, with every other line in the PRD it touches, and wait |
| Write the PRD into a docs tool other than files | write-external-tool | Amber |
| Share the PRD outside the workspace | publish-or-send | Red |

The skill never sets `status: approved`. A person does, once the grade passes, because approval is a sign-off and only a person signs off.

## Workflow

1. **Find the idea and its state.** Read the idea, its verdict, its research and every source they cite. If there is no verdict, or it is not Go, say so and offer `idea-to-verdict`; go on only on the person's yes, and write the missing verdict into the Why as an assumption. Done when you can name the idea, the verdict and every source the PRD will lean on.
2. **Ground it.** Read the personas the idea names and note which are proto-personas (`proto: true`, under 60% evidence). Read the strategy, the glossary, the closest one or two PRDs for shared terms and dependencies, and any metric export that holds a baseline. Done when each persona, baseline and rule you will use has a source or is marked as an assumption.
3. **Show the outline.** Before drafting, show in under 15 lines: the one line; the release (who it serves, what they can do, and why nothing smaller tests the headline bet) and what waits for a later one; what this PRD decides and who decides the rest; the headline metric and its baseline; the stages the Why will test. Done when the person confirms or corrects the frame, because this is the cheapest moment to change direction. Quote each answer word for word under What this PRD decides, labelled `[E: <name>, <date>]`, or cite the decision file that already quotes it.
4. **Draft.** Write every section to [the PRD format](references/prd-format.md) and its size rules, and build the Why as [the Why and its tests](references/why-and-validation.md) sets out. Label every claim `[E: path]`, `[I]` or `[A]` and set `evidence` from the count. Scope bullets and rules are decisions, so they carry a label only where they lean on a source. Done when every required section is present and every claim carries a label.
5. **Check the size.** Run `node scripts/check-prd-size.mjs <file>` from this skill's folder. Split a rule that is over by behaviour. When the body is over, cut the release rather than trim words: propose to the person which people or behaviour ship first, and move the rest to a later PRD, leaving one line each under Non-scope. Done when it exits 0.
6. **Call the risk register when it applies, and test the draft.** If the PRD touches money, health, personal data, safety or regulation (the vertical starter's `risks.md` says what counts, if one exists; otherwise judge from the strategy and the signals), hand it to `risk-register`, and link the register from Risks and `links` without restating its rows. Then test six things:
   - The one line alone says what this is and whether it touches the reader's work.
   - Every rule is testable, and says what the product does, not how it is built.
   - Every setting or action has its who may change it row: read each rule once more and list every verb a person can do in it, such as confirm, undo or mark.
   - Every open question names an owner, a date, what it holds up and a confidence.
   - No two rules give opposite results for the same case. Settle a clash, or list it as an open question.
   - Every measure's data is something the rules let the product keep.

   Done when the PRD links a register or says in one line why none is needed, all six pass, and the size check still exits 0.
7. **Write and link.** Create `prds/PRD-n-<slug>.md` with the frontmatter in `standards/artifact-frontmatter.md`: `type: prd`, `station: prd`, a person as `owner`, `links` to the idea and the verdict. Add the PRD id to the idea's links, with one line in its change log. The workspace check stays red on that link until the PRD's grade passes; say so when you hand back. Write the track-record row. Done when the file exists, every link resolves and the row is written.
8. **Grade and hand on.** Audit every label as `standards/output-contract.md` sets out, with the backing words in the run's `audit.md`, and run the workspace check. Then hand the PRD to `verify-before-send` as a separate pass that sees only the PRD, the station's `done_when`, this definition of done and the sources. Fix every blocker and major, set `graded: pass`, and offer `grill-me` in PRD mode, the next station. A correction the person makes goes to `log-correction`. Done when the grade is pass.

When `.factory/config.yaml` has `teach: true`, add that step's note from the teach notes after each step.

## Definition of done

- `check-prd-size.mjs` exits 0: a body of 2,500 words or fewer, each rule one behaviour in 60 words or fewer, each decision one line.
- Scope opens by naming one release. What waits for a later one is a short list, not specified.
- Every required section in the PRD format is present.
- The Why opens with one governing thought and has a stage table: for each stage, what we believe, the evidence, the test and the kill signal.
- Users are personas from `context/personas/`, by id and descriptive name, never a first name. Each proto-persona is marked as one. Nobody is "the user". A persona the PRD needs and the panel lacks is an open question, never an invention.
- Every success metric has a baseline with its source, or reads "baseline unknown, measured by <date> through <what>". One metric is the headline; guardrails are marked as guardrails.
- Every non-scope line is something a reader might assume was in, and says where it went.
- Every rule is testable. Every setting or action has a who may change it row, with refusal words wherever someone can be turned away.
- Every line of screen words still agrees with each rule on what is kept, deleted, closed or shown, and names everything a rule stores. Check again after any cut: a shortened promise is the usual slip.
- Every open question names its owner, the date by which it must be answered, what it holds up, and a confidence.
- No release dates: order and dependencies only. Dates a decision sets, such as a gate or a check date, may stand beside the decision that set them.
- A risk register is linked from Risks, or the PRD says in one line why none is needed.
- Frontmatter is valid, every claim is labelled, `evidence` matches the labels, and every link resolves.
- House voice: no em dashes, no banned words, sentence case headings.

## Output contract

Each PRD makes calls about what will happen, so the four parts live in its own sections:

- **Baseline**: each success metric's current value and where it came from, in the metrics table.
- **Trade-off**: the Why names which non-scope lines hurt, and whom.
- **Confidence**: on the headline bet in the Why and on every open question, each with the evidence that would change it.
- **Check date**: the date `metrics-review` first reads the success metrics back, and what it reads.

The headline bet ("<headline metric> moves from <baseline> to <target> by <check date>") is one row in `record/track-record.md`: date, `write-prd`, the PRD id, the call, the confidence, the check date, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

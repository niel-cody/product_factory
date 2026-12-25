---
name: behavioural-read
description: >-
  Reads a decision, price, offer or nudge for perceived value and framing, sets credible alternatives
  beside the obvious one (one that looks irrational) and designs the smallest honest test. Use for
  "behavioural read", "how will people see this price", "a cheaper way to change this behaviour",
  "reframe this". Do NOT use for a full council decision (convene-council), the business case
  (leadership-review) or a screen's usability (design-lens-review).
license: Apache-2.0
metadata:
  tier: job
  stage: all
  station: "any"
  status: new
  tested-on: claude-opus
---

# Behavioural read

## What it is

A lens on how people actually judge value, risk and effort, crediting behavioural economics as its source. It takes a decision and asks one question first: **what belief, feeling or behaviour has to change, and what is the smallest honest intervention that could change it?** The principle that makes it worth having: perceived value is real value, so a change to framing, defaults, timing or reassurance is weighed beside the build, and often costs a fraction of it.

It speeds up the pricing workshop, the naming debate and the "why aren't people using it?" meeting, where the team reaches for a bigger feature when a smaller signal might do. It is a lens, never a person: it speaks by its principles and credits published work, and it never speaks as anyone.

## The map

| | What | Through |
|---|---|---|
| Reads | The subject: a decision, price, offer, name, onboarding step, nudge, PRD section or screenshot, and its sources | the ideas, docs or designs adapter |
| Reads | The member file [behavioural-read.md](../../councils/behavioural-read.md); a workspace `councils/behavioural-read.md` overrides it | files |
| Reads | `context/personas/` (whose behaviour should change), `signals/`, `record/metrics/`, `decisions/`, `context/strategy.md` | files; metrics adapter |
| Writes | `REV-n-<slug>.md` in the subject's folder, type `review` | the docs adapter, files by default |
| Writes | `read-returns.md` (each pass's brief and answer, word for word) and `audit.md` in the run folder | files |
| Writes | One row in `record/track-record.md` | files |

## Mode

- **Green, write-workspace-draft**: the review in draft, the pass returns, the experiment design, the track-record row.
- **Amber, amend-approved-artifact**: linking the review from an approved subject. The read never edits its subject; it lists changes for the subject's owner.
- **Amber, write-external-tool**: writing through an adapter other than files.
- **Red, publish-or-send** and **spend-money**: launching the experiment to real people or paying for it. The read designs the test; a person runs it.

## Workflow

1. **Name the behaviour.** Read the subject and its sources. Write who should believe, feel or do what differently, in one sentence ("first-time travellers book a departure without messaging the guide first"), and the conventional answer the team is leaning towards. Read `decisions/`, reversed first, for anything already tried. Done when the behaviour, the people and the conventional answer are each one line, and earlier attempts are listed.
2. **Find the felt problem.** From signals and personas, say what the problem feels like from the person's side, and whether the pain is the wait, the effort, the doubt or the cost. Label each claim; a guess about feelings is `[A]` and says what would test it. Done when the felt problem is written beside the technical one, and the two are compared.
3. **Plan the passes and show them.** Two passes always, one more when personas exist: the **conventional pass** (what the obvious answer assumes about behaviour and what it misses), the **behavioural pass** (the method in [method.md](references/method.md), run by the member file), and the **persona pass** (each persona whose behaviour should change reads the shortlist and says how it lands). Name personas under 0.6 evidence as proto-personas, and leave out any persona the behaviour does not touch, with the reason. Show the plan with the outline of the review. Done when the passes, the personas and who is left out are in the draft.
4. **Run the passes apart.** Each pass is a sub-agent given only its brief (templates in method.md): the subject, the evidence in its source's words, and its own file. The persona pass runs one sub-agent per persona, after the behavioural pass, given only the shortlist and its persona file. A doer that cannot start sub-agents itself hands the briefs back to the session that started it, one file per pass, because a doer that reads every brief before it answers any has already lost the independent view. Without sub-agents, run each as a headless call with no tools; failing that, one after another, each told to set aside earlier answers, and the review says "The passes did not run independently" and why. Write every brief and answer to `read-returns.md`. Done when every pass has returned.
5. **Set out the alternatives.** From the returns: the reframing; two to five credible alternatives, at least one that looks irrational, each with when it would work and when it would not; and the cheap multipliers (timing, default, order, framing, honest social proof, what the product signals). Check each against the dark patterns in method.md; one that deceives is struck and replaced by its honest version. Done when every alternative has its conditions, its evidence type and a verdict: recommend, test first or do not.
6. **Design the smallest honest test.** For the recommended alternative, fill [experiment.md](references/experiment.md): the behaviour, hypothesis, intervention, audience, comparison, success and guardrail measures, size or duration, and what would disprove it. Name what the data cannot see and how that gap will be covered. Then test the test: the intervention changes one thing, so a result points at the hypothesis and nothing else, and the test lists what is held equal between the arms, when each shared step happens included; the guardrail, the clashes and the ethics row meet experiment.md's rules; and the disproof is a result the test's size can read and the hypothesis forbids, so it could not happen if the hypothesis were true. Done when every field is filled or marked `[A]` with what would fill it, and both tests hold.
7. **Write the review.** Use the shared review shape in leadership-review's [review-format.md](../leadership-review/references/review-format.md), filled as method.md, "Filling the review", sets out. Passes' words point to "(read returns)" with no label. Say plainly what not to do. Done when the review meets the definition of done.
8. **Hand over.** List lines with no label (`node scripts/check-workspace.mjs <workspace> --unlabelled <review>`) and label each that states a fact. Audit every evidence label against its file and log changes in `audit.md` (`standards/output-contract.md`): an `[E]` never rests on a line its own file labels `[A]` or `[I]`, the strategy's included, and a feeling stays `[A]` even where research names the effect. A claim made in more than one place carries the same label in each; an `[I]` resting on an `[A]` names it; a change marked "now" that rests on an `[A]` names the check that clears it first. Send the review to verify-before-send as a separate pass. Put it to the subject's owner. A decision they take goes to decision-log; a price or plan call that needs a panel goes to convene-council. Done when the grade is written and the owner's question is open.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- The behaviour to change, the people and the conventional answer are each named in one line; earlier attempts are listed.
- The felt problem is written beside the technical one, every claim labelled.
- The passes ran apart, or the review says they did not; proto-personas are marked beside every line they gave.
- Two to five alternatives, at least one that looks irrational, each with when it works, when it does not, its evidence type and a verdict.
- No alternative deceives the people it serves; any struck one is shown with its honest replacement.
- The test has every field and a guardrail measure; it changes one thing, and its disproof is a result the hypothesis forbids and the test's size can read; what the data cannot see is named.
- The review follows the shared shape, says what not to do, and carries the output contract; `evidence` matches the labels; the subject was not edited.
- `status: in-review`, the owner is a person, the track-record row exists. Then hand the review to verify-before-send.

## Output contract

The recommendation is a call. The review's Confidence section carries **baseline** (the behaviour today, measured where a measure exists, with its source), **trade-off** (what the recommendation gives up, including the build it may replace or delay), **confidence** (band and number; medium at most when the felt problem rests on `[A]` lines or every persona in the pass is a proto-persona) and **check date** (when the test's success and guardrail measures are read). One row goes to `record/track-record.md` with outcome `open`.

## Teach notes

What each step does, why it matters and what a strong product person watches for: [teach.md](references/teach.md).

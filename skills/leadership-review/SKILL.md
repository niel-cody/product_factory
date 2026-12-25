---
name: leadership-review
description: >-
  Tests an idea, PRD, price or plan against the leadership seats by role (finance, engineering, sales and
  the rest), each in its own pass, and returns verdicts, clashes and ranked changes. Use for "leadership
  review", "can we sell, support and fund this", "what would finance say", "pressure-test the business
  case". Do NOT use for a full council decision (convene-council), one idea's Go or No (idea-to-verdict)
  or a screen (design-lens-review).
license: Apache-2.0
metadata:
  tier: job
  stage: all
  station: "any"
  status: new
  tested-on: claude-opus
---

# Leadership review

## What it is

The commercial and executive read on a piece of work: should we invest in it, what risk do we accept, and can we sell, support and deliver it. It seats the leadership functions by role, never by name, and lets each answer alone. The principle: **every seat answers on its own ground, and their disagreements are written down, not averaged away.** Sales wants the win, finance wants the margin, support says sold is not adopted, product wants coherence and engineering prices the complexity. A review that hides those pulls is a summary, not a review.

It speeds up the investment or steering review you would hold before committing build time, for the many product people who cannot get the leadership team in one room. It does not debate screens: design-lens-review and user-panel-review do that.

## The map

| | What | Through |
|---|---|---|
| Reads | The subject: an idea, PRD, pricing or packaging proposal, plan or a plain question, and every source it cites | the ideas or docs adapter |
| Reads | The seat files in `councils/seats/` (`../../councils/seats/` from this skill); a workspace `councils/seats/` file overrides the factory file of the same name | files |
| Reads | `context/strategy.md`, `context/personas/` (buyer and blocker seats), `decisions/`, `record/track-record.md`, `record/metrics/`, the vertical starter's `risks.md` if one exists | files; metrics adapter |
| Writes | `REV-n-<slug>.md` in the subject's folder, type `review` | the docs adapter, files by default |
| Writes | `seat-returns.md` (every brief and answer, word for word) and `audit.md` in the run folder | files |
| Writes | One row in `record/track-record.md` | files |

## Mode

- **Green, write-workspace-draft**: the review in draft, the seat returns, the track-record row.
- **Amber, amend-approved-artifact**: adding the review's id to the `links` of an approved subject. The review never edits its subject; changes go into the review as a ranked list, each with an owner, because the person who approved the subject owns its content.
- **Amber, write-external-tool**: writing the review through any adapter other than files.
- **Red, publish-or-send**: sending the review to anyone outside the workspace. Draft the note; a person sends it.

## Workflow

1. **Name the question.** One sentence a leader could answer yes or no to, such as "Should we commit one engineer to PRD-002 until 7 May?", with the subject and who decides. Read the subject, everything it links, and `decisions/` with reversed and superseded decisions first, so the review does not reopen something already settled without saying so. Done when the question names the subject and its owner, and every earlier decision it touches is listed.
2. **Pick the seats.** Follow [seat-picking.md](references/seat-picking.md): the core five (product, chief executive, finance, engineering, customer success and support), plus each conditional seat whose ground the subject touches. Never seat all ten by default. Name every seat left out with its reason. For each seat, check the workspace holds what it needs to answer (finance needs a cost or revenue figure, data needs a baseline); a seat without it sits marked "context thin". Done when the roster, left out and context marks are in the draft. Show them with the outline of the review, then go on unless the person changes it.
3. **Brief each seat.** One brief each, from the template in seat-picking.md: the question, the subject, the evidence quoted word for word with its source, and that seat's file. Nothing else: not the other seats, not your notes. Done when every seat has a brief.
4. **Run each seat alone.** Run each as a parallel sub-agent given only its brief. A doer that cannot start sub-agents itself hands the briefs back to the session that started it, one file per seat. Without sub-agents, run each as a headless model call with no tools. Failing that, run them one after another, each told to set aside every earlier answer, and never revise an answer after reading another; the review then says "The seats did not run independently" and why. Write every brief and answer to `seat-returns.md`. Done when every seat has returned a judgement (pass, pass with changes, fail), labelled findings, required changes, a confidence and the kind of evidence it rests on.
5. **Name the clashes.** For each place two seats want different outcomes, write both sides in their own terms and call it real or cosmetic. Mark a fail on safety, the law or someone losing money as a floor, and name it by one of those three grounds (a no on personal data is the law, data protection): it blocks until the subject changes so the floor holds, and no count of other seats outweighs it. Do not settle a real clash by majority or seniority. Mark it for the owner, or hand it to convene-council when the decision needs a chair's ruling. If every seat agrees, write the strongest case against, from the sources, as a clash the review raised. Done when every real clash has a row with its outcome.
6. **Rank the changes.** Merge the seats' required changes, so one change appears once with every seat that asked for it. A merged change keeps every asking seat's condition whole. Where seats ask for different things, such as a decision signed against a risk accepted, that is a clash for step 5, not a merge. Never let a change settle a clash the review leaves to the owner. A figure you restate or correct is recomputed from its source, every case of "lowest", "highest" or "any" checked, with the working in `audit.md`. Rank floors first, then changes backed by evidence over inference over assumption, then by how many seats asked, then cheapest to make. Each has the artifact and section it touches, what it blocks, and an owner who is a person. Done when every required change from every seat is in the list or merged into one that is.
7. **Write the review.** Follow [review-format.md](references/review-format.md). Seats' words point to "(seat returns)" with no label, because a seat saying it does not make it true; a fact you add carries its own label. Set the overall verdict by the rules there, and cap confidence where a core seat was context thin or the seats did not run independently. Done when the review meets the definition of done below.
8. **Hand over.** List the review's lines with no label (`node scripts/check-workspace.mjs <workspace> --unlabelled <review>`) and label each that states a fact. Audit every evidence label against its file, logging changed lines in `audit.md` (`standards/output-contract.md`). Send the review to verify-before-send as a separate pass. Then put it to the owner of the subject: they decide what to change, and the owning skill makes each change (write-prd or grill-me for a PRD), shown before and after where the subject is approved. A decision the owner takes on the strength of the review goes to decision-log. Done when the grade is written and the owner's question is open.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- The question is one sentence naming the subject and its owner; earlier decisions it touches are listed.
- The core five sat, or the review says which is missing and why; every conditional seat sat or is left out with a reason; no seat sat by default.
- Every seat ran alone on its brief alone, or the review says the seats did not run independently.
- Every seat has a judgement, labelled findings, required changes, a confidence and its evidence type; seats with thin context are marked beside their findings.
- Every real clash shows both sides and an outcome; floors are marked as blocking; nothing was settled by count.
- Every required change appears once, ranked, keeping each asking seat's condition whole, with where it lands, what it blocks and an owner. No change settles an open clash. The subject was not edited.
- The output contract is complete, every claim is labelled, seats' words carry "(seat returns)" and no label, and `evidence` matches the labels.
- `status: in-review`, the owner is a person, the track-record row exists. Then hand the review to verify-before-send.

## Output contract

The overall verdict is a call. The review's Confidence section carries all four parts: **baseline** (where the subject and its headline measure stand today, with the source), **trade-off** (what proceeding gives up or delays, named, never "none"), **confidence** (band and number, capped as review-format.md sets out, and what evidence would move it) and **check date** (when the verdict is read back, and the measure read then). One row goes to `record/track-record.md` with outcome `open`. Ranked changes are actions, not calls, and carry no contract.

## Teach notes

What each step does, why it matters and what a strong product person watches for: [teach.md](references/teach.md).

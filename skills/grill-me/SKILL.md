---
name: grill-me
description: >-
  Questions you on a plan, decision or design one turn at a time, proposing an answer to each, and keeps
  going until no branch is left open. PRD mode writes the grill record and amends the PRD. Use for "grill me",
  "poke holes in this plan", "stress-test my PRD", "interview me on this decision". Do NOT use for a panel
  verdict on a decision (convene-council), to write the PRD in the first place (write-prd) or to cut it
  into stories (prd-to-stories).
license: Apache-2.0
metadata:
  tier: job
  stage: define
  station: "5"
  status: new
  tested-on: claude-opus
---

# Grill me

## What it is

Questions a person about a plan, a decision, a design or a PRD. It asks one thing per turn, proposes an answer each time, and keeps going until every branch the release rests on is closed. It stands in for the spec review where a sharp colleague pokes holes, for the many product people who have nobody to do it.

The one principle: **a branch is closed only when it is decided, or handed to a named owner with a date.** A grill closes the branches the release rests on, and no more: each extra branch adds rules, and a PRD with too many rules is one nobody reads.

The interview rules live in [the interview engine](references/interview-engine.md). `start-here` and `build-personas` interview by the same rules, so a person learns the rhythm once.

## The map

| Mode | Reads | Writes |
|---|---|---|
| Plain: any plan, decision or design | The subject (a workspace file, a pasted plan, or the person's own words), `context/`, `decisions/` | The record in the conversation; each decision the person keeps as `decisions/DEC-n-<slug>.md` |
| PRD: a PRD in `prds/`, or the line's grill station | `prds/PRD-n`, its idea, verdict, research, personas, `models/`, `designs/PRD-n/`, `decisions/`, earlier grill sessions | `prds/PRD-n-grill.md`; `grill-transcript.md` in the run folder; the amended PRD; `decisions/DEC-n` for root decisions; rows in `record/track-record.md` |

PRDs are read and amended through the docs adapter. When its tool is not reachable, work on the files and say so.

## Mode

| Action | Class | Light |
|---|---|---|
| Ask questions, draft the record | none: nothing is written yet | Green |
| Write the grill record or a decision file; amend a PRD at `draft` or `in-review` | write-workspace-draft | Green |
| Amend a PRD a person has approved | amend-approved-artifact | Amber: show each change as before and after, and wait. A yes covers only the changes the person has seen; a yes given in advance is not one |
| Amend a PRD held in a docs tool other than files | write-external-tool | Amber |

Record first, act never: in plain mode the skill changes nothing in the plan itself, because the person owns what happens next. Nothing is published or sent.

## Workflow

1. **Pick the mode and the subject.** PRD mode when the subject is a PRD or the line calls the grill station; plain mode otherwise. Say in one sentence what is being grilled and confirm it. If there is only an intention, ask for the plan in the person's own words first, because you cannot test what is not stated. Done when subject and mode are confirmed.
2. **Read before asking.** Read the subject and everything it links. Read `decisions/` and earlier grill sessions, reversed decisions first, so nothing settled is asked again. In PRD mode, copy out word for word each change line and hard floor of every decision the PRD honours (its verdict first), since a summary or the strategy's wording is not what binds the PRD. Work out what the sources already answer. Done when you hold two lists: what the sources settle, and what they leave open.
3. **Map the tree and show it.** Take the standard branches in the engine, prune them to what the subject touches, and in PRD mode add the PRD's dependencies, metrics and any open question that lacks an owner or a date. An open question with both is carried, not asked again. Name the release, then sort each branch: does the release rest on it? A branch about people or behaviour outside the release is parked in one line (question, owner, date) and never walked. Put the root dependency first, then order by uncertainty times impact. Done when the person has seen the branches to walk, the parked ones and the order.
4. **Run the loop.** One question at a time, by the engine: branch and count, the question, two to four genuine options, and the answer you would pick with its reason and trade-off. Put source-settled answers forward for a yes. Challenge a weak or contradictory answer once, then accept the person's call. When an answer changes an earlier decision, reopen it. Four checks hold the loop to what is known and already decided:
   - **Show the floor first.** Before a question that touches a decision the PRD honours, put that decision's change line and any hard floor in front of the person word for word.
   - **Check each answer against the session.** After every answer, compare it with each earlier answer in this session. A clash is the next question, before any new branch, because two answers that disagree reach the PRD as two rules that disagree. An answer that adds a measure also asks whether the rules let the product keep the data it reads.
   - **Name the route past a floor.** When an answer would break a verdict's hard floor or change line, say so and offer the three routes as the options: hold the floor; re-run the verdict with `idea-to-verdict` on new evidence; or the verdict's owner writes an overrule, with its reason, into that verdict. The PRD never moves a floor on its own.
   - **Ask the customer what their word means.** When a rule rests on what a word or a setting means to a customer, look for a source where one says so. If there is none, do not recommend an answer. Defer the question to a named person who asks a customer by a date, before the rule is written, because the owner can only guess.

   A new branch that comes up is sorted as in step 3 before it is asked. Done when every branch the release rests on is decided, or deferred to a named owner with a date.
5. **PRD mode: walk the gap lenses.** Walk each rule of the release through [the gap lenses](references/gap-lenses.md). Answer from sources first, ask a shared question once, and take money, safety and personal data first. Then walk once the rules this pass added or changed. If that second pass adds rules too, stop and apply the stopping rule. Done when both passes are finished.
6. **Write the record.** Use the shape in [the grill record](references/grill-record.md). Plain mode: in the conversation, then each decision the person keeps as a decision file. PRD mode: a new session section in `prds/PRD-n-grill.md`, never rewriting an earlier one, and every turn word for word in `grill-transcript.md` in the run folder, with run frontmatter as [the run record](../run-the-line/references/run-record.md) sets. Done when the record shows no open branch.
7. **PRD mode: amend the PRD.** Follow "Amending the PRD" in the grill record.
   - Add each decision as one line, edit the body to current truth, and turn each deferral into an open questions row.
   - Put every call that changes what a tester or a user sees into a rule, the ones the person let stand without a veto included. Stories are cut from the PRD and never read this record.
   - Give anything new the product keeps a deletion time and a place in the screen words that name what is kept.
   - Keep each rule to one behaviour in 60 words. An answer that adds a behaviour adds a rule.
   - Search the workspace for whatever a change touches: the risk register, the model, and the stories that cite the rule. List them for `risk-register`, `domain-model` and `prd-to-stories`, and leave the edits to those skills.
   - Run [the PRD size check](../write-prd/scripts/check-prd-size.mjs). If it fails, apply the stopping rule.
   - The person confirms the record last, after the final change.

   Done when every answer is in the PRD, the size check exits 0 and the confirmation is recorded.
8. **Grade and hand on.** Before the person sees any draft, check it:
   - No confidence is higher than that of a part, a decision or an open question it rests on. Name the open questions one by one.
   - Each check date names a source that can show the case it reads.
   - The workspace check passes on a copy with the drafts applied, or the drafts name what it fails.
   - `node scripts/check-workspace.mjs <workspace>` with `--hedges`, `--unlabelled`, `--movers` and `--stale` lists nothing left to fix in the files touched.

   A line changed after the person's yes goes back to them, however small. Then audit the labels as `standards/output-contract.md` sets out, with the backing words in the run's `audit.md`, and hand the record and the PRD to `verify-before-send` as a separate pass that sees only them, the station's `done_when`, this definition of done and the sources. Fix what it finds. Offer the next station: `domain-model` when the PRD touches quantities, money, scheduling or permissions, `prd-to-prototype`, or `prd-to-stories`. In plain mode, offer `convene-council`. A correction goes to `log-correction`. Done when the grade is pass.

### The stopping rule

Stop asking and propose a release cut to the person when any of these is true:

- the session opened more branches than it decided (parked and deferred ones do not count as decided);
- the PRD now has a second session (an answer to a question already in the open questions register is an amendment, not a session);
- the second pass of the gap lenses still added rules;
- `check-prd-size.mjs` fails.

Any of them means the PRD holds more than one release. Put the cut as one question: which people or behaviour ship first and still test the headline bet, what moves to a later PRD, and your recommendation. On a yes, show the cut as before and after, move the rest out, and leave one line each under Non-scope. If the person says no, record their reason and finish only the branches already open. A PRD that fails the size check is not handed on.

A grill is one conversation and does not split. In PRD mode, the reading in step 2 can run as one sub-agent per linked artifact, each returning what its artifact settles and leaves open; on clients without sub-agents, read them in turn.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- Every question carried a recommended answer with its reason, and real options where there was a choice.
- No question was asked that a source or an earlier decision already settled.
- Every branch the release rests on is decided, or deferred to a named owner with a date. Every other branch is parked in one line. If the person stopped early, the unwalked branches are listed as open and the record is not marked done.
- Any new words someone reads were tried as that person: what do they now do or wait for, who else has to know, what ends the wait, and do the words give away anything a rule keeps from them?
- Every contradiction between answers was raised and settled, each as the question after the answer that caused it.
- Every question that touched a decision the PRD honours showed its change line and any hard floor word for word; an answer that would break one took a named route (hold, re-run or overrule).
- No confidence for a whole bet is higher than the confidence of a part it depends on.
- The person confirmed the record.
- PRD mode: the grill record has valid frontmatter; every rule of the release went through the gap lenses; every answer, deferral and change is in the PRD, with its change log line; and `check-prd-size.mjs` exits 0.
- Where the stopping rule applied, a release cut was put to the person and the answer recorded.
- An approved PRD was changed only after the person saw and accepted each change.
- House voice throughout.

## Output contract

Each recommendation is a call, and the person makes the decision. Root decisions carry the full contract in their `decisions/DEC-n` file:

- **Baseline**: what the PRD or plan said before the grill.
- **Trade-off**: what the chosen option gives up, named.
- **Confidence**: in the decision, and the evidence that would change it.
- **Check date**: when the decision is read back, and what will be read (usually the PRD's headline metric date).

Each root decision is one row in `record/track-record.md`: date, `grill-me`, the DEC id, the decision, its confidence, the check date, outcome `open`. A root decision amended on a later day gets a new row with that day's date, and the earlier row stays as it was called, because `check-factory` reads rows back by date. Other decisions keep their trade-off in the record and add no row. The record's sharpest remaining risk carries a confidence, no higher than that of any open question or decision it rests on (`standards/output-contract.md`).

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

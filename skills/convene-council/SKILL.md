---
name: convene-council
description: >-
  The chair: seats user personas, design lenses, leadership seats and the behavioural read on one decision, runs one to three rounds, names the clashes, resolves them and writes the decision. Use for "convene the council", "pressure-test this decision", "what would the council say", "get the panel to argue it out". Do NOT use to take one idea to Go, Not yet or No; use idea-to-verdict. Do NOT use to question a plan one step at a time; use grill-me.
license: Apache-2.0
metadata:
  tier: workflow
  stage: discover
  station: "3, 8"
  status: new
  tested-on: claude-opus
---

# Convene the council

## What it is

The chair. It takes one decision, seats the members who have a stake in it, lets them disagree in the open, and closes the argument with a decision a person signs. The principle: **the clash is the value, and the chair closes it.** A pile of opinions helps nobody; a decision with its trade-off named does.

It speeds up the review you would hold if you could get your users, a designer and your leadership in one room before committing. At station 3 it runs inside idea-to-verdict. At station 8 it settles what the design and user panel reviews disagree on. Any time, it can settle a single hard call.

## The map

| | What | Through |
|---|---|---|
| Reads | The subject: an idea, research brief, PRD, prototype, screenshot or a plain question, and the sources it cites | the ideas, docs or designs adapter |
| Reads | `context/personas/`: the user panel, buyer and blocker seats, the anti-persona, each with its `evidence` share | files |
| Reads | The factory's `councils/` (`../../councils/` from this skill): `chair.md`, `lenses/`, `seats/`, `behavioural-read.md`. A workspace `councils/` folder overrides any file of the same name | files |
| Reads | `context/strategy.md`, the vertical starter's `risks.md` if one exists, and `decisions/` for earlier calls on the same question | files |
| Writes | `decisions/DEC-n-<slug>.md`, type `decision` (type `verdict` when idea-to-verdict calls) | the docs adapter, files by default |
| Writes | `council-transcript.md` in the run folder: every brief and every answer, word for word; and `audit.md` there for changed claim lines | files |
| Writes | The subject's link to the decision, and one row in `record/track-record.md` | the subject's adapter; files |

The chair's full rules are in [chair.md](../../councils/chair.md). This workflow carries what you need if that folder is not installed beside the skill.

## Mode

- **Green, write-workspace-draft**: the decision file in draft, the link on a draft subject, the track-record row.
- **Amber, amend-approved-artifact**: adding the link to an approved subject. Changes the council wants in an approved PRD or design go into the decision as a list; the council never edits them, because the person who approved them owns their content.
- **Amber, write-external-tool**: writing the decision through any adapter other than files.
- **Red, publish-or-send**: sharing the record outside the workspace.
- The council never approves its own decision. It sets `status: in-review`; only the named owner sets `approved`.

## Workflow

1. **Name the decision.** One sentence, a choice someone can make, with the options and who decides. Read the subject and any earlier decision on the same question. Done when the sentence names the options and the owner.
2. **Write done first.** Three to five success criteria a stranger could check, and the confidence bar the decision needs (for example "medium or above to commit build time"). Done when both are in the draft before any member speaks, because criteria written after the argument bend to fit it.
3. **Pick who sits.** Follow [panel-picking.md](references/panel-picking.md). List every member available, seat four to eight with a stake, and name who is left out and why. Mark each persona under 0.6 evidence as a proto-persona and each not validated in 90 days as stale. The roster names each persona's id and marks and links its file; read the share and dates to set the marks, but never copy them into the record, because they drift. A roster line that states a fact carries a label. Name what is missing: a member type the decision needs with no file, or a grid cell it touches with no persona. Done when the roster is in the draft. Show it with the outline of the record, then go on. Stop only if fewer than two members with different stakes exist, and offer build-personas.
4. **Brief each member.** One brief each, from the template in panel-picking.md: the decision, the options, the subject, the evidence with sources quoted word for word, and that member's own file. The anti-persona also gets its one question, in the plain words given there. Nothing else, not the other members and not your notes. Done when every member has a brief.
5. **Round 1, independent.** Run each member as a parallel sub-agent given only its brief. A doer that cannot start sub-agents itself (it is one) hands the briefs back to the session that started it, one file per member, to run that way. Without sub-agents, run each as a headless model call with no tools and only its brief. Failing that, run them one after another, each pass told to set aside every earlier answer, and never revise a round 1 answer after reading another; the record then says the council was not independent. Write every brief and answer, word for word, to `council-transcript.md` in the run folder. Done when every member has a verdict (pass, pass with changes, fail), the option it backs, a reason in its own terms, labelled claims and what would change its mind.
6. **Name the clashes.** For each disagreement, write both sides in their own terms and call it real (different outcomes wanted) or cosmetic (same outcome, different words). If every member backs the same option, the chair makes the case for the option nobody backed, with its sources, and enters it as a clash the chair raised. Done when every real clash has a row in the clash table.
7. **Rounds 2 and 3, only if needed.** Round 2 runs when there is a real clash or any fail: each member in the clash sees every other side's position (two or more, when the panel splits three ways) without its name and holds, shifts or concedes, with one reason. Round 3 runs only if a changed option or new evidence could settle a clash that still blocks, and goes to every member on either side of that clash, and to no one else. Stop after any round that changes nothing; never run a fourth. Done when each clash shows the round it ended in.
8. **Resolve.** Apply the order in chair.md: hard floors (safety, the law, money lost) first; then evidence over inference over assumption; then an evidence-based persona over a proto-persona; then what people can do over how it looks; then, when evidence is even, the option cheaper to undo. Done when every real clash is resolved, settled by a changed option, accepted as a named trade-off, or escalated to the person.
9. **Write the decision.** Follow [decision-record.md](references/decision-record.md). If no lenses or seats were available, or every seated persona is a proto-persona, cap confidence at medium and say why. Members' words in the decision point to the transcript as "(council transcript)", with no label: what a member said is never evidence for what is true. The Rounds section cites the transcript file. Link the subject to the decision and add the track-record row, unless idea-to-verdict called you, because it writes the one row for the verdict. Done when the record meets the definition of done below.
10. **Hand over.** First list the record's lines with no label (`node scripts/check-workspace.mjs <workspace> --unlabelled <record>`) and label each that states a fact, roster and table cells included. Then audit every evidence label against the file it cites, and log each changed line in the run's `audit.md` (the rule is in `standards/output-contract.md`). Then send the record to verify-before-send as the grader. Then put it to the owner: approve, change or overrule. An overrule is written into the record with its reason. Whoever takes the owner's answer, this chair or the session that started it, fills in the sign-off once the grade is a pass, so no signed record still says it awaits its grade. Done when the grader's verdict is written and the owner's question is open.

## Definition of done

- The decision is one sentence with its options, and the success criteria and confidence bar were written before round 1.
- Every seated member has a round 1 answer with a verdict, the option it backs and a reason in its own terms, kept word for word in `council-transcript.md`. If round 1 was not independent, the record says so.
- Everyone left out is named with a reason, and every missing member type is listed as not in the room.
- Every proto-persona is marked in the roster and beside each of its findings, and the recommendation names them, or says none sat.
- Every real clash shows both sides, the round it ended in, and one of the four outcomes. A unanimous room has the chair's case for the option nobody backed.
- The done check marks each criterion met, partly met or not met, with evidence.
- The output contract is complete, every claim is labelled `[E: path]`, `[I]` or `[A]`, members' words carry "(council transcript)" and no label, and `evidence` in the frontmatter matches the labels. The roster copies no evidence share or date.
- Every evidence label was audited against its file, and changed lines are logged in `audit.md`.
- `status: in-review`, the owner is a person, the subject links to the decision, and the track-record row exists.
- Then hand the record to verify-before-send.

## Output contract

The decision carries all four parts in its own section: **baseline** (the state today and where that comes from), **trade-off** (what the choice gives up, named, never "none"), **confidence** (band and number, measured against the bar from step 2, and what evidence would move it) and **check date** (when to read the outcome and exactly what to read). The changes required are actions, not calls, and carry no contract. Each decision writes one row to `record/track-record.md` with outcome `open`.

## Teach notes

What each step does, why it matters and what to watch for: [teach.md](references/teach.md). What graded runs caught, and the checks they became: [corrections.md](references/corrections.md).

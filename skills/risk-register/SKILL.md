---
name: risk-register
description: >-
  Keeps a risk register for a PRD, release or process: each risk pinned to a named flow and
  rated on fixed scales, with the control that covers it (or "no control"), who owns it and when to look again. Use for "risk review this PRD", "what could go wrong with payments here", "build a risk
  register", "is this safe to release". Do NOT use to pressure-test the PRD (grill-me), to write it
  (write-prd) or for a seat-by-seat challenge (leadership-review).
license: Apache-2.0
metadata:
  tier: job
  stage: define
  station: "4"
  status: new
  tested-on: claude-opus
---

# Risk register

## What it is

One table of what could go wrong in one release or process: how likely it is, how bad it would be, what covers it today (or the words "no control"), who owns it and when it is looked at again. A leader should read it in three minutes and know which risks are waiting for them. `write-prd` calls it at station 4 when a PRD touches money, health, personal data, safety or regulation; a person can run it alone on any document. It speeds up the pre-launch risk review.

The one principle: **name the flow or drop the risk.** Every risk points at a flow, a piece of data or a money movement in this document. The swap test holds the line: put a different PRD in its place, and if the risk reads just as true there, drop it, because a risk that fits every document protects none.

## The map

| Reads | Writes |
|---|---|
| The subject: a PRD in `prds/`, a process or a release, with the decisions and grill record it links, through the docs adapter | `prds/RISK-n-<slug>.md`, `type: risk`, beside the PRD, through the docs adapter |
| `context/strategy.md` (constraints), `context/glossary.md`, and the signals the subject cites | One row in `record/track-record.md` for the register, and one per high-impact risk with no control |
| The vertical starter's `risks.md`, if `.factory/config.yaml` names one | In the run folder: `lens-returns.md` (flows, returns and cuts), `audit.md`, and `policy-replies.md` where one is needed |
| Leadership seat files in `councils/seats/`, if present; otherwise the questions in [the lenses](references/lenses.md) | |
| Any earlier register on the same subject, which this run updates | |

A register for a process or a release with no PRD goes in `prds/` too, because the workspace check reads it there. When the docs adapter's tool is not reachable, write the file and say so.

## Mode

| Action | Class | Light |
|---|---|---|
| Write or redraft the register while it is `draft` or `in-review` | write-workspace-draft | Green |
| Change a register a person has approved | amend-approved-artifact | Amber: show each row before and after |
| Accept a high-impact risk that nothing controls | default (no class fits, so the gate's default holds) | Amber, always: queued for a person and the risk's owner, with the control proposed |
| Draft the reply to a customer whose request breaks policy or regulation | write-workspace-draft | Green: drafted in the run folder only |
| Send that reply, or share the register outside the workspace | publish-or-send | Red: a person sends it |
| Write the register into a docs tool other than files | write-external-tool | Amber |

The skill never changes the subject. A control the PRD should carry is a proposal, and the PRD's owner decides.

## Workflow

1. **Find the subject and its version.** Note its id, status, `updated` date and release, and read the decisions it links and any earlier register. Done when the version is named and the earlier rows are listed.
2. **List the flows.** Every place this release moves money, stores or sends data, changes a permission, makes a promise to a customer, or could let someone be hurt, each with its section. Done when every kind has a flow or is ruled out.
3. **Show the plan.** Show the flows and which lens reads each, as [the lenses](references/lenses.md) assign them. Done when the person has seen it; go on unless they change it.
4. **Run the lenses independently.** One sub-agent per lens, in parallel, each given the subject, its flows, its questions and [the scales](references/scales.md), never another lens's return, so they do not converge on one view. A doer that cannot start sub-agents hands the briefs back to the session that started it, one file per lens. Where there are no sub-agents at all, run the lenses in turn, write each return before reading the next lens's questions, and say so in the header. Done when every lens has returned risks or "nothing on these flows" to `lens-returns.md`.
5. **Merge and cut.** Merge risks that share a flow and a failure, or that one control would cover. Run the swap test and cut what fails, with the reason in `lens-returns.md`. Aim for twelve rows or fewer. If more than twelve real risks are left, the release is too big: tell the PRD's owner, list what is over, and stop there; never drop a risk to fit. Done when twelve or fewer remain, or the owner has the list.
6. **Rate and cover.** Give each risk its likelihood and impact on the scales, its control and whether it exists today, an owner, a date or trigger, and a source label. The owner is a person or role the workspace names, never a guess; otherwise write "owner needed" and ask. Done when every cell is filled.
7. **Draft the policy reply, if one is needed.** Where a customer can ask for something that would break policy or regulation, draft the reply in `policy-replies.md`, marked unsent: what we cannot do, why in plain words, and what we can do instead. Done when each is drafted, or none is needed.
8. **Write, check and grade.** Write the register to [the register format](references/register-format.md), high impact with no control first. Run `node scripts/check-size.mjs <file>` from this skill's folder; it fails a register over 1,200 words or twelve risks. Audit the labels as `standards/output-contract.md` sets out, and run the workspace check with `--stale` on the register. Write the track-record rows, and queue each high-impact risk with no control as Amber for a person and its owner. A gap in the PRD goes to `grill-me` as a question; the register never takes the answer itself. Then hand the register to `verify-before-send` as a separate pass that sees only the register, the station's `done_when`, this definition of done and the sources. Fix every blocker and major. Done when the grade is pass and every Amber item is queued.

**When the PRD changes**, read again only the rows whose flow the change touches, then run step 8. Replace the old text; do not add the history of each review to the page.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- `scripts/check-size.mjs` passes: 1,200 words or fewer, one to twelve risks.
- The header gives the baseline, the overall reading, the confidence and the check date, and names in one line the lenses with nothing to say.
- Every risk is one sentence that names the flow, data or payment it lives in, and passed the swap test.
- Every row has likelihood and impact on the scales, a control that exists today, one that is planned with the rule it cites, or "no control" with a proposed one and its cost, an owner or "owner needed", a date or trigger, and a source label.
- Every high-impact risk with no control is queued Amber. A risk left uncovered is called an accepted risk, with who accepted it and when.
- Each policy reply is a draft in the run folder, marked unsent.
- The subject was not changed. Frontmatter is valid, `evidence` matches the labels, every link resolves.
- House voice: no em dashes, no banned words, sentence case headings.

## Output contract

The register is a call about how well the release is covered:

- **Baseline**: the subject's version and the main controls that exist today, in the header.
- **Trade-off**: one header line with what the controls cost most (time, a step for users, a delay), and the cost of each proposed control in its cell; a risk left uncovered is an accepted risk, in those words.
- **Confidence**: one band for the register, in the header, with what would change it.
- **Check date**: each risk's date or trigger; for the register, 30 days after release, or the PRD's first check date if no release date is set.

One row in `record/track-record.md` for the register ("PRD-n carries k risks, j high impact with no control"), and one per high-impact risk with no control, each with a confidence and a date, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

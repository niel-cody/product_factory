# The skill standard

Every skill in the Product Factory passes this standard. Read it before you write or change a skill. `npm run check` enforces the parts a script can see; the grader and the evals enforce the rest.

## Format

Skills follow the open Agent Skills format (agentskills.io/specification). One folder per skill under `skills/`, holding `SKILL.md` and, where needed, `references/`, `assets/` and `scripts/`.

Frontmatter:

```yaml
---
name: prd-to-stories            # matches the folder; lowercase and hyphens
description: >-                 # 300 to 450 characters, hard cap 500
  ...
license: Apache-2.0
metadata:
  tier: workflow                # way-in | workflow | job | step | scheduled
  stage: deliver                # discover | define | design | deliver | build | verify | launch | learn | all
  station: "9"                  # the station number(s) in the line, or "all", "any", "context"
  status: new                   # in-progress | new | stable | archived
  tested-on: claude-opus        # comma-separated agents or models it has been proven on
user-invocable: false           # steps and scheduled skills only
---
```

No version field. The repo versions by commit, and maturity is the `status`.

## The description

An agent chooses which skill to run by reading the descriptions of all the skills it has. It carries three things and nothing else:

1. One line on what the skill does.
2. Three to five trigger phrases a person would actually say.
3. The do-NOT cases, each naming the skill to use instead.

Keep it between 300 and 450 characters. The hard cap is 500, because a listing has a size budget and long descriptions push other skills out of view.

## Naming

- A workflow is named input to output, `<input>-to-<output>`: `feedback-to-idea`, `prd-to-stories`. Lined up, the workflow names trace the line.
- A job is `<verb>-<thing>`: `write-prd`, `build-personas`.
- The front door is `factory-compass`.
- No jargon or acronym a newcomer would not know. PRD is fine; an internal nickname is not.
- The test: three fresh readers see only the name, and at least two describe the job correctly. A new or renamed skill passes it before it merges.

## Tiers

| Tier | What it is | Who calls it | Hidden from the menu |
|---|---|---|---|
| Way in | A front door: routes, or takes a raw request and does it | A person, to start | No |
| Workflow | Takes a piece of work from its input to a finished hand-over, using steps along the way | A person | No |
| Job | A single task someone names directly | A person | No |
| Step | Runs inside a workflow, or as a check for another skill | Workflows and the agent | Yes |
| Scheduled | A run on a timer | A schedule, or a person for a dry run | Yes |

Steps and scheduled skills set `user-invocable: false` where the client supports it. Every tier stays callable by the model, so a plain request still reaches a step.

## Sections

Every SKILL.md has these sections, in this order, as level-two headings:

1. **What it is**: the job, and the one principle that makes the skill worth having.
2. **The map**: what it reads, what it writes, and through which adapter.
3. **Mode**: what it may do alone and what waits for a person, by action class from `line/reversibility.yaml`.
4. **Workflow**: numbered steps, each with a checkable end. A skill that makes an artifact shows the outline first.
5. **Definition of done**: the bar it checks itself against before it hands back.
6. **Output contract**: where it recommends, claims or makes a call (see `output-contract.md`). A skill that makes no call says so in one line.
7. **Teach notes**: a pointer to `references/teach.md`.

## Craft rules

- **Under 150 lines.** Long material moves to `references/`, each file under 150 lines and one level deep.
- **The no-op test.** Take out one sentence. If the agent would act the same without it, it goes. "Be thorough" goes. "Report a pattern only once five sources show it" stays.
- **Reasons inline.** A rule that could look arbitrary carries its reason in the same sentence, so it survives edits by people who did not write it.
- **Say what to do.** Every "never" has a matching "do this instead" in the workflow.
- **Problem first.** A skill finds its own context in the workspace. It never asks for a context dump before it starts.
- **Plan before build.** A skill that makes an artifact shows an outline, plan or list of states before the final output.
- **Check before hand-back.** The skill checks its output against its definition of done, then hands it to the grader.
- **Split work.** When a skill is large (a council, a review in several passes, many targets at once), it says which parts go to sub-agents, and how to run those parts one after another where sub-agents are not available.
- **Screens are inputs.** Any skill that reviews a screen, a design or a build accepts screenshots and images as first-class inputs.
- **Proportion.** Small jobs get small skills. Long examples and tables go in references.
- **Name the human ritual.** Say which piece of real work the skill speeds up (the weekly review, grooming before planning), not only what it outputs.
- **Vendor-free.** A skill never names a tool in its workflow. It says "through the ideas adapter". See `adapters/`.
- **Industry-free.** A skill never assumes a vertical. What an industry cares about comes from the workspace's vertical starter if one exists; otherwise from the signals and the workspace's own context.

## Portability

Paths are relative to the skill folder. No client-only feature is required. Sub-agents and hooks are enhancements a skill describes, always with a sequential fallback.

## The record

- **Output contract.** Any call carries baseline, trade-off, confidence and a check date (`output-contract.md`).
- **Track record.** Every call gives a line in the workspace's `record/track-record.md`.
- **Corrections.** Each skill keeps `references/corrections.md`, started when the first correction arrives. One line each: date, what was wrong, what it became. When the same correction turns up a second time, it is written into the skill as a check, and its log line points to that check.
- **Teach notes.** Each skill keeps `references/teach.md`: per step, what it did, why it matters, and what a strong product person watches for. The site's Learn pages are built from these files.

## The two evals

- **Routing eval** (`evals/routing-eval.json`): plain-language requests, weighted to near-miss pairs, each judged by three fresh judges who see only the skill listing. A request takes the pick two of three agree on; no majority is a split and scores as a miss. Pass mark 93%. It runs whenever a description changes, and `npm run check` fails when the listing has changed since the last recorded run.
- **Quality eval** (`evals/quality-eval.json`): realistic situations, each paired with the skill meant to answer it, scored on whether that skill's output carries the output contract.

A change that drops either score does not merge.

## Definition of done for a skill

- Frontmatter valid; description within the cap, with triggers and do-NOT cases that name real skills.
- All seven sections present and in order; under 150 lines; references under 150 lines; every relative link resolves.
- Passes the no-op test and the craft rules that apply.
- `references/teach.md` written.
- Proven on the Waypoint example, with the artifact and the grader verdict committed.
- Routing eval re-run with no drop; CHANGELOG entry; counts regenerated, never typed.

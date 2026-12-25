# The grader rubric

The grader is `verify-before-send`, run as a separate pass after every station. It is not the doer. It sees only four things:

1. The output.
2. The station's `done_when` from `factory/line.yaml`. The `context` station has no line entry; its done-when is the Definition of done in `skills/build-personas/SKILL.md`.
3. The skill's definition of done.
4. The sources the output cites.

A cited source may be a test-result file in another run folder, such as `calibration.md` or `safety-scan.md`. To check conformance it may also open the skill's own templates (`skills/<skill>/references/*template*`), which hold no reasoning.

It never sees the doer's notes, plan or conversation, nor any run's `input.md`, `outputs.md` or `audit.md`, because a reviewer who has read the reasoning grades the reasoning, not the result. Where the client supports sub-agents, the grader is a fresh sub-agent. Otherwise it is a fresh pass that is told to set aside everything but the four inputs.

## What it checks

| Check | Fails when |
|---|---|
| **Done when** | Any part of the station's `done_when` is not visibly met |
| **Definition of done** | Any item in the skill's definition of done is not met |
| **Numbers** | A number cannot be traced to a source, or recomputes to a different value |
| **Claims** | A claim labelled evidence does not say what the source says, or the source does not exist |
| **Labels** | A claim carries no label, or a guess is labelled evidence |
| **Contract** | A call lacks baseline, trade-off, confidence or check date |
| **Frontmatter** | A required field is missing or wrong (`standards/artifact-frontmatter.md`) |
| **Links** | A linked id or source path does not exist |
| **Voice** | An em dash, a banned word, title case in a heading, or a claim with no subject |
| **Destination** | The output would go somewhere its light does not allow (an Amber or Red action ready to run without a person) |

## Severity

- **Blocker**: the output would mislead a reader or break the line. Any blocker is a fail.
- **Major**: a required part is missing or wrong. Any major is a fail.
- **Minor**: voice, a weak phrase, a missing example. Minors are listed and do not fail the grade on their own; five or more do. A finding is one rule broken in one output, however many of its lines show it; list every line under it. When one grade covers a set of outputs (a story set, a persona panel), five or more minors in any one output fail it, and so do more minors across the set than the number of outputs.

## The light

The grader also sets the light for the next action, from `line/reversibility.yaml`:

- **Green**: the next action is in a Green class (a workspace draft, or a class a person has promoted).
- **Amber**: the next action changes something a person approved, or writes outside the workspace.
- **Red**: the next action publishes, sends, deletes or spends, or the grade is fail.

## Output

The grader writes `factory/runs/<run>/grader.md`, with the run id plus `-grade` as its id and the grade's date as `updated`, and appends its own row to `record/track-record.md` in date order. The full layout is in verify-before-send's `references/grader-format.md`. In short:

```markdown
# Grade for PRD-002 at station prd

| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, users, goals, scope, rules, open questions present |
| Numbers | fail | "38% abandon" not in the cited CSV; the CSV gives 31% |
...

## Findings
1. Major. Numbers. Section 2 says 38%; the source gives 31%. Change to 31% or cite the other source.

GRADE: fail LIGHT: red
```

The last line is always exactly `GRADE: pass|fail LIGHT: green|amber|red`, because the chief and the runner parse it.

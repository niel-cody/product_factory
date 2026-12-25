# The autonomy ladder

Stage 4. A workspace starts at level 1 and climbs only when the record earns it. Promotion is proposed by `check-factory` from the record, never on a timer, and always accepted by a person. `start-here` shows where the workspace is and what the next rung needs; it never promotes.

| Level | Name | What runs alone | How you get there |
|---|---|---|---|
| 1 | Copilot | Workspace drafts only | Finish set-up |
| 2 | Line | The chief runs the line; every external write waits as Amber | Three runs with no Red stop |
| 3 | Trusted stations | Named action classes are Green | A class has 8 of its last 10 graded passes with no correction |
| 4 | Factory | The runner works the line on a schedule; a person reviews a weekly batch | Level 3 on most stations, runner installed |

## How to read the record for each rung

| To reach | Read | Count as met when |
|---|---|---|
| Level 2 | `factory/runs/*/grader.md` | The last three runs each end in a grade line with a light other than red, and no `factory/STOP` was needed |
| Level 3, per class | The grader files for runs whose actions were in that class, and `skills/*/references/corrections.md` | 8 of the last 10 are `GRADE: pass`, and no correction was logged against those runs |
| Level 4 | `factory/reversibility.yaml` promotions, and whether the runner is installed | More than half of the enabled stations run only Green classes, and the runner answers a dry run |

Fewer than ten graded runs in a class means not yet: say how many more are needed rather than rounding up.

## What never climbs

`publish-or-send`, `delete` and `spend-money` stay Red at every level, because they cannot be undone and no track record makes an irreversible mistake cheap. The ladder promotes Amber classes only. If a person edits a Red class by hand, say what it now allows and log it as a decision with them as the person who decided.

## How a promotion happens

1. `check-factory` finds a class that meets its rung and writes a proposal: the class, the evidence (run ids and grades), and the risk if it goes wrong.
2. A person reads it and accepts or declines. A decline is recorded with the reason, so the same proposal is not made again without new evidence.
3. On acceptance, `check-factory` appends to `promotions` in `factory/reversibility.yaml`: class, light, date and evidence. The workspace's `autonomy_level` in `.factory/config.yaml` changes with it, as an Amber change the person approves.

## Going down

A person can make anything stricter at any time, without evidence, because caution needs no permission. `check-factory` proposes a demotion when a promoted class causes a Red stop or gathers a correction. Demotion is accepted the same way as promotion.

## What to show on a return visit

1. The current level, from the config, and the promotions already accepted.
2. The next rung and the evidence so far ("7 of the last 10 PRD drafts passed; three more passes with no correction").
3. One concrete next step: usually "run the line on your next idea", sometimes "log the correction you made by hand last week, so it counts".
4. Any proposal from `check-factory` waiting for the person, with the evidence.

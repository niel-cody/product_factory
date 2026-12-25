# The factory in two minutes

Give this when someone asks what the factory is. Six ideas, in this order, one or two lines each. Where the person has a workspace, point at their own files instead of the generic path. Then stop and ask what they are working on.

## The opener

The Product Factory is the product team you never had. It takes an idea from the first signal to a measured result through a line of stations, and a person signs off everything that counts. Six ideas explain all of it.

## The six ideas

| # | Idea | Say | Where it lives |
|---|---|---|---|
| 1 | **Line** | The ordered stations an idea passes through, from signal to read-back. You can switch stations off or add your own. | `factory/line.yaml` |
| 2 | **Station** | One step on the line: a skill, what it needs, what it makes, and what "done" looks like. A separate grader checks every station's output. | an entry in the line |
| 3 | **Gate** | Every action has a light. Green runs alone, Amber waits for you with the exact change, Red stops and asks. You sign off on what is hard to undo. | `factory/reversibility.yaml` |
| 4 | **Council** | A panel of personas, design lenses and leadership seats that argues about a decision before you make it. | `context/personas/`, `councils/` |
| 5 | **Record** | Every call carries a confidence and a check date, and is read back later against what happened. | `decisions/`, `record/` |
| 6 | **Correction** | When you fix an output, the fix is logged. Seen twice, it becomes a check in the skill, so the factory stops making that mistake. | each skill's `references/corrections.md` |

## The close

Everything is markdown files in a folder you own, so any agent or person can pick the work up. Autonomy is earned from the record, never assumed: the factory starts by drafting only, and does more on its own as its graded runs show it can.

Then ask: "What are you working on?" and route the answer.

## Pointing at their own workspace

| If the workspace shows | Say |
|---|---|
| Open ideas | "IDEA-002 is at the grill station; run-the-line would take it from there." |
| `teach: true` | "Teach mode is on, so each skill will explain its steps as it works." |
| `autonomy_level: 1` | "Right now the factory drafts and stops after each station for you to look." |
| No `factory/` folder | "There is no workspace yet. start-here sets one up and runs a tour first." |

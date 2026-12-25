# The report format

`tests/REV-n-persona-uat.md`, one per release and build. **At most 900 words**, table marks and link targets not counted: the full sessions are in the run's `uat-log.md`.

## Frontmatter

As `standards/artifact-frontmatter.md` sets out: `type: review`, `station: verify`, `status: in-review`, the next free REV number, the PRD's owner. `links` names the PRD, the release's stories and each persona seated. `sources` lists every persona file and the build notes.

`evidence` is counted from the labels as always. What a simulated user did carries no label, so the share says nothing about users and may be 0. That is right, and the report leaves it so.

## The parts, in order

### Title and top lines

```markdown
# Persona UAT of calendar sync for solo guides

**4 of 6 goals finished without help. One persona thought they had finished and had not.**
Simulated users: played by AI agents, not real people. This finds confusing words and dead ends. It does not show that anyone wants this or finds it easy.
Build: commit 4f2a9c1, test copy, 2027-04-06. Sessions run apart: yes.
```

### `## Goals`

| Persona | Goal | Result | Where it turned | Next, in real life |
|---|---|---|---|---|
| PER-001 | Keep Saturday for the client who texted | gave up, thinking it was done | Closed the wrong Saturday; nothing showed which trip it was | "Tell the client it's sorted" |
| PER-012 (test, proto-persona) | Stop bookings for Sunday by keyboard | finished with help | Could not see where the focus was | "Do it on the other site" |

Above the table, one line covers every row: `What each persona did and said is in the UAT log.` The rows are examples, not real sessions. Worst result first.

### `## Findings`

| # | Where | What happened | Who | Check with real people? |
|---|---|---|---|---|
| F01 | Close a date | The message says "Closed" and not which departure (UAT log) | PER-001, PER-011 (test, proto-persona) | Yes |

- Quote the words on the screen exactly, and the persona's words exactly.
- Say what stopped them. Leave the fix out: "PER-001 wanted a calendar view" is written as "PER-001 could not tell which Saturday they had closed".
- A fault the runner met outside a session goes here too, with "Found by the runner, not in a session" under Who.
- No severity; `tests-to-bugs` rates findings.
- A cause is a guess, and is labelled `[I]` with its reason.

### `## For real sessions`

At most five lines. Each names the finding or the question, who to try it with, how many people, and what to watch for:

> F01: three solo guides who sell on more than one site. Ask them to keep a day free, then ask which day they closed. Watch whether they check.

Put first any finding that rests only on proto-personas or test personas, because nothing but the team's guess stands behind it.

### `## Who sat`

| Persona | Kind | Why seated |
|---|---|---|

Kind is panel, test or anti, with proto-persona or stale where it applies. Link each file; never copy its evidence share or dates. Then **Left out**, and **Nobody tried this for**, one line each.

### `## Output contract`

Baseline, trade-off, confidence and check date, as the skill sets out.

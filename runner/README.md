# The runner

The runner works the Product Factory's line from a terminal, with no chat window. For one idea it picks the next station, starts a session of the agent you have installed to do the work, starts a second session to grade it, and copies the drafts into your workspace if they pass. Anything that needs a person waits for you in a file. It follows the same rules as the `run-the-line` skill, and you never need it: "run the line on IDEA-007" in a chat does the same job.

## Start

From the factory folder, with Node 20 or later:

```sh
npm install
node runner/bin/product-factory.mjs status --workspace ~/my-product
node runner/bin/product-factory.mjs run --idea IDEA-007 --workspace ~/my-product
node runner/bin/product-factory.mjs run --idea IDEA-007 --workspace ~/my-product --write
node runner/bin/product-factory.mjs stop --workspace ~/my-product
```

The third line is a dry run. The fourth does the work, and uses your agent account. The package is not published, so run it from here.

## Safety rules

- **It writes nothing until you say `--write`.**
- **`factory/STOP` stops it.** It looks before every station and every session, and twice a second while a session runs. To start again, delete the file.
- **The doer and the grader are separate sessions.** The grader gets the output, its sources, the rubric, the station's done-when, the skill's definition of done and templates, and a list of artifact titles. It never gets the doer's words or notes.
- **The runner reads the grade line itself.** A line it cannot read is a fail. So is a pass written over a blocker or a major.
- **Sessions work on a copy.** Only new files and drafts come back, only into the artifact folders, and only if they pass and the light is Green, or if all that is Amber is a change beside them.
- **The rest waits for you**, with before and after, in `queue.md` in the run folder. That covers a change to anything that is not a draft, a deletion, a signal, a setting, anything outside the workspace and any write to an outside tool. This holds even for classes you have promoted.
- **It never approves anything**, and a session cannot grade its own work.
- **It never answers for you.** A question stops the run and goes in `questions.md`. A choice made without you must quote the line in the skill that allows it, and is listed under "Assumptions taken".
- **A session does not get your other logins.** It is passed a short list of plain variables and its own agent's key variables. Cloud keys, GitHub tokens and other tools' keys stay out.
- **One retry after a failed grade, then it stops.** The count starts again after you answer a question. The failed drafts are kept beside the run record.
- **Files you change during a run are left alone.** The session's version waits in the queue.

Two limits. The workspace check runs before the grader, and a fail there uses the same single retry. At `autonomy_level: 1` the runner works one station and stops; set 2 in `.factory/config.yaml` to let it go on.

## When it waits for you

- **`questions.md`:** write after each "Answer:", then run the same command. If it names drafts, read them first. The next session finishes those drafts, so you may edit them too.
- **`queue.md`:** to take a change, copy its `.proposed` file over the real one. To turn it down, delete the `.proposed` file. Then run the same command.

## Commands and flags

| Command | What it does |
|---|---|
| `init` | Makes the smallest valid workspace from the factory's defaults. It overwrites nothing. Then open your agent there and say "Run start-here" |
| `run` | Works the line for one idea |
| `next` | Names the station it would pick, and why |
| `status` | Shows every station for each idea, and what waits for you |
| `stop` | Writes `factory/STOP` |

| Flag | For | What it does |
|---|---|---|
| `--idea IDEA-007` | `run` (needed), `next`, `status` | The idea |
| `--write` | `run`, `init` | Do the work |
| `--dry-run` | `run`, `init` | The default: say what would happen |
| `--to <station>` | `run`, `next` | The last station to work. `run` stops at `ready` if you leave it out |
| `--agent <name>` | `run` | `claude`, `codex`, `gemini` or `opencode`. The first one installed if you leave it out |
| `--budget <limit>` | `run` | Minutes, sessions or both: `60m`, `8s`, `60m,8s`. Here `s` means sessions. The default is `60m,12s` |
| `--max-stations <n>` | `run` | Stop after this many stations |
| `--workspace <path>` | all | The workspace folder. This folder if you leave it out |
| `--help` | all | The short version of this page |

| Exit code | Meaning |
|---|---|
| 0 | Done, or stopped where you asked |
| 2 | The command could not be read |
| 3 | Waiting for you |
| 4 | Failed twice |
| 5 | Budget reached |
| 6 | `factory/STOP` exists |
| 7 | No agent, or its session broke |

## Agents

Every flag passed to an agent is in `lib/agents.mjs`. None skips all permission checks, and a test fails if one is added.

| Agent | Tried | What holds it to the copy |
|---|---|---|
| `claude` 2.1.356 | Yes: one invented idea, twice, from signal to ready | Its restricted mode: no shell, no web, file tools held to the folder |
| `codex` 0.179.0 | No session run. Flags checked against the tool | Its own sandbox, which stops writes outside the folder and the system's temporary folder, but not reads. It has a shell |
| `gemini` 0.74.1 | No session run. Flags checked against the tool | Only file edits are approved without asking; the rest is refused. The runner marks the scratch folder as trusted for that session, or Gemini could not write |
| `opencode` 1.19.6 | No session run. Flags checked against the tool | Permissions set to deny everything but file tools in the folder |

With an agent that has not been tried, start with `--max-stations 1` on a copy of your workspace.

**What the real runs showed.** Claude has twice taken one new idea in a copy of the Ledgerline example to ready. Three stations were switched off there: model, prototype and design review. The first run found faults in the runner, which are fixed. The second ran on the fixed version, with the disk read-only outside the workspace: 23 sessions and 83 minutes of session time, not counting the waits for a person. It stopped six times to ask, one version failed its grade and was put right, no grader was given a doer's notes, and nothing of the run was written outside the workspace. The evidence is in `evals/runs/m5-done-when.md`.

**What to expect.** A small change takes one to two hours of session time and several rounds of questions. It was the same idea both times, so treat the figures as a guide.

**What a session cannot do.**
- It has no web and no connectors, so research rests on the files in `signals/`.
- It has no shell, so the word counts and checks that a skill's own scripts make are done by reading.
- It starts no sub-agents. A council is played by one session, and its record says it was not independent. The grader is always a separate session.

**`opencode` and other logins.** The runner passes no cloud keys to a session. `opencode` can still use whatever provider login its own config finds on your machine. Check that config before you use it.

## Tests

`cd runner && npm test`. They use a fake agent, so they need no account.

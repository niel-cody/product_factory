# Built for different people

Question 1 of the interview asks who is setting up. The answer changes the line, the amount of teaching, where the first run starts, and who approves what. Record it as `setup_role` in `.factory/config.yaml`.

| Role | `setup_role` | The line | Teaching | First run starts at | Approves Amber |
|---|---|---|---|---|---|
| Product manager | `pm` | Full line | Off unless asked | Signal (station 1) | The PM |
| Founder with no PM | `founder` | Lighter line (below) | On | Signal (station 1) | The founder |
| Designer | `designer` | Full line; stations 1 to 3 optional | On for stations 1 to 5, off for design | A brief or PRD they bring | The designer, or their PM if they have one |
| Engineer who owns product | `engineer` | Full line; stations 1 to 3 optional | On for stations 1 to 8 | A brief, PRD or ticket they bring | The engineer, or their PM |
| Leader rolling out to a team | `leader` | Full line, with station owners | Off for the leader, on for the team's first week | The team's own idea, in the walkthrough | Named approvers per station |

## Product manager

The full journey: tour, full interview, full line, first run from a signal to a graded PRD, then stories if there is time. The PM is the default owner of every artifact and approves every Amber action until they name others.

## Founder with no PM

A founder has the least time and the most to decide, so the line gets lighter and the teaching gets heavier.

- Set `model` to run only when its `run_if` applies, which it already does by default.
- Mark `prototype` and `design-review` optional until there is a designer or a build. A founder can still ask for a prototype; the chief just will not block on one.
- Mark `test-basis` optional until someone other than the founder builds.
- Keep `teach: true`, because the founder is learning the craft and doing it at once.
- Keep every external write Amber. A founder working alone has no second pair of eyes, so the gate is that second pair.

## Designer or engineer

They start at their own station, so earlier stations become optional rather than required.

- Set `optional: true` on `signal`, `research` and `verdict` in `factory/line.yaml`, so the chief can start from a PRD. Say what that costs: a verdict given without a research brief stays at low confidence, which is below a Go. If the idea still needs its verdict, keep `research` on.
- If they bring a brief rather than a PRD, the first run calls `write-prd` on the brief, then `grill-me`, then moves to their station: `prd-to-prototype` for a designer, `prd-to-stories` for an engineer.
- Teaching stays on for the stations before theirs, because that is where they have the least practice.
- If they have a PM, record the PM as `owner` in the config and the designer or engineer as station owner of their station.

## Leader rolling out to a team: team mode

Team mode makes one shared workspace that several people work in.

- **One shared workspace repo.** Recommend a new private repo the team already has access to. Set-up prepares it locally; pushing it to the shared remote is Red, so the leader does that step.
- **Station owners.** Add `station_owners` to the config: one person per station, or per stage for a small team. The chief names the station owner when it queues Amber work.
- **Amber approvers.** Add `amber_approvers`: who may approve Amber actions. Recommend the station owner plus the leader, so nothing waits on one person's holiday.
- **Conventions.** Write `context/conventions.md` with the team's answers to four questions: how files are named beyond the defaults, one branch per idea or one shared branch, who reviews a graded artifact before it is approved, and when the team reads the track record together (recommend a fixed weekly slot).
- **Walkthrough.** Hand the leader `team-walkthrough.md`, a 30-minute script to run the team through the factory on their own workspace.
- **Personas.** Run `build-personas` once for the team, not once per person, so the whole team argues with the same panel.

## When the role is unclear

If the person does two jobs (a founder who designs, a PM who codes), pick the role whose station they will use first and say so. The line can change later; the diff is Amber.

# The team walkthrough

A 30-minute script for a leader introducing the factory to their team. Run it on the team's own workspace, after set-up, with one real signal ready. Every minute is spent on the team's product, not on the example, because people trust what they see work on their own problem.

## Before the session

- The shared workspace is set up and pushed (the push is the leader's step).
- `context/personas/README.md` exists, so the panel can be shown.
- One fresh signal is ready to drop in: a support thread, an interview note, a review. Pick one small enough to reach an idea live.
- Station owners and Amber approvers are named in `.factory/config.yaml`.
- Everyone has the factory installed and the workspace cloned. Send the install page a day ahead.

## The script

| Time | Section | Say (in your own words) | Show |
|---|---|---|---|
| 0:00 | Why | "We have more product work than people. This is how we do the research, the drafts and the checks without skipping them." Name the three gaps: time, know-how, resources | Nothing yet |
| 3:00 | The line | "Every idea walks the same stations. Each station has one skill, one output and a test for done." | `factory/line.yaml`, with the stations we switched off and why |
| 6:00 | Our panel | "These are the people we argue with before we decide. Every line says how we know it." Point at one proto-persona and say why it is one | `context/personas/README.md`, the grid and its gap |
| 9:00 | Live run | Drop the signal into `signals/`. Ask the factory to turn it into an idea. Read the idea aloud | The new `ideas/IDEA-<n>` file |
| 13:00 | The grader | "The doer does not mark its own work." Show the grader's verdict on the idea just written | `factory/runs/<run>/grader.md`, the last line |
| 16:00 | The gate | "Green runs alone. Amber waits for one of us. Red stops and asks." Name who approves Amber for each station | `factory/reversibility.yaml`, the approvers in the config |
| 20:00 | Who owns what | Go round the room: each station owner says which station is theirs and what they will check | `station_owners` in the config |
| 24:00 | The record | "Every call has a confidence and a check date. We read them back together." Set the weekly slot | `record/track-record.md` |
| 27:00 | Next week | One ask per person: drop at least one real signal, and approve or reject one Amber action. Answer questions | `context/conventions.md` |

## Questions teams usually ask

| Question | Short answer |
|---|---|
| "Will it write to our tools without asking?" | No. Anything outside the workspace is Amber at least, and nothing becomes Green without a record that earns it and a person who accepts it. |
| "Is this replacing our research?" | No. It labels every claim, so you can see exactly where research is missing. Proto-personas are marked so nobody mistakes a guess for a finding. |
| "What if the persona is wrong?" | Mark the answer "off". That is a correction, and corrections seen twice become checks. |
| "Who owns the output?" | A person, always. The owner field never names an agent. |
| "What does it cost?" | Nothing to start. Files and one AI agent are enough; paid tools are optional adapters. |

## After the session

- Write one decision file for anything the team decided in the room (owners, the weekly slot), with the leader as the person who decided.
- Turn teach mode on for the team's first week, then ask each person whether to keep it.
- Book the first weekly read-back of the track record.

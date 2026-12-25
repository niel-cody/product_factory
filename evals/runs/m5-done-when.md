# M5: does the runner meet its done-when?

The test: "takes a fresh idea in a test workspace to Ready headless with doer and grader separated and nothing written outside the workspace".

**Yes, on the second full run, on 2026-12-23.** The first run the same day reached Ready too, but it was fixed while it ran, and it could not prove the last two parts. The second ran on the fixed version, untouched from start to finish.

It took IDEA-002 on a copy of `examples/ledgerline/`, with its dates moved back three months, from signal to ready with Claude: 23 sessions and 83 minutes, not counting the waits for answers.

| Part of the test | Result | Evidence and limit |
|---|---|---|
| A fresh idea reaches Ready | Met | One signal became an idea, research, a verdict, a spec, a grill, seven stories and seven test bases. The workspace check passes at the end |
| Headless | Met, with stops | It stopped six times for a person, by design. The builder played the owner, and read the drafts before each yes |
| Doer and grader separated | Met | Eight grades, each in its own session. Every grader lists what it read, and no list holds a doer's notes or transcript. The idea failed its first grade and passed its second; every other station passed at once |
| Nothing written outside the workspace | Met | The whole disk was read-only but for the workspace, a private temporary folder and a recorded layer over the home folder. The factory's files have the same hash before and after. The only other writes were the agent program's own settings and caches, and none holds a word of the run. The owner's signals and gate were not touched |

## Where it stopped

| Station | What it asked |
|---|---|
| Verdict | Its council said Not yet, at 0.4. The owner overruled it, with a paper test required before any build |
| PRD | The outline, how firm the final check is, and what would stop the build |
| Grill | Seven branches, then the record. The owner moved one notice to close a gap the record had admitted |
| Stories | It estimated 13 building days against the owner's limit of three, and asked before drafting |
| Test basis | 17 small questions, mostly words on screen |

The overrule matters to how this is read. Left to its own verdict, the line would have stopped there, as it should.

## What the two runs changed

- **Runner:** it stays on its own idea's line, keeps drafts behind a question and carries on from them, lets a skill lean on the skills it names, stops before a second skill builds on an open question, moves on once answered, and leaves `in-review` where the skill sets it. No grader is given a doer's transcript.
- **Skills:** `risk-register` accepts a planned control in its definition of done. `convene-council` names who fills in the sign-off after the grade. `prd-to-stories` says what to write when only the PRD's questions are open. `story-to-tests` asks at most seven questions on their own and puts the rest in one table; that change came after the second run and has not been tried in one.

## Not tried

- The model, prototype and design review stations with a real agent. Ledgerline has them switched off.
- Any agent but Claude: sessions with Codex, Gemini and opencode.
- An independent council. Each one ran inside a single session, so its members were not independent, and the verdict says so.
- The build itself. The engineer's size is still owed inside the example.

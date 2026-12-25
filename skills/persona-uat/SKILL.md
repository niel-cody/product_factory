---
name: persona-uat
description: >-
  Lets each persona a release touches try to get their own job done on the working build, each run apart
  with every action and screen logged, to find confusing words and dead ends. Use for "run UAT with the personas", "can a
  new guide finish this", "try the app as our users". Do NOT use to judge a design or decision
  (user-panel-review), to run test scenarios (exploratory-qa) or for access standards (accessibility-audit).
license: Apache-2.0
metadata:
  tier: job
  stage: verify
  station: "13"
  status: new
  tested-on: claude-opus
---

# Persona UAT

## What it is

Gives the working build to each persona the release touches and lets them try to get their own job done. UAT is user acceptance testing. It speeds up the hallway test, where you hand someone your phone and watch, and it tells you what to look for when you do that with real people.

The one principle: **a simulated user finds confusion, and never proves demand.** An agent playing a guide can show that a label makes no sense or a flow has no way out. It cannot show that a guide wants the feature, or finds it easy. So every report says it was simulated, and names what a real person must check.

`user-panel-review` asks personas what they think, usually before the build. This skill gives them a job and watches whether they finish.

## The map

| Reads | Writes |
|---|---|
| The PRD's users and the personas they name in `context/personas/`, test personas included | `tests/REV-n-persona-uat.md`, type `review`, one per release, to [the report format](references/report-format.md), through the docs adapter |
| The build notes: how to run it, what is simulated | `uat-log.md` in the run folder: every brief, then each session's actions, screens and closing answers |
| The working build, through a browser tool; or screens shown one at a time | One row in `record/track-record.md` |

Only the runner reads the PRD and the build notes. The personas never see them.

## Mode

| Action | Class | Light |
|---|---|---|
| Write the report and the log | write-workspace-draft | Green |
| Let personas use a test copy with invented accounts | write-external-tool | Amber: one yes covers the run, for the build and accounts shown |
| Anything on the build that reaches a real person | publish-or-send | Red |
| A real payment | spend-money | Red |
| Invite real people to a session | publish-or-send | Red: draft who and what to ask; the person invites them |
| Change the build, a requirement or a persona | not this skill: findings go to `tests-to-bugs`, a persona that rings false to `build-personas` | |

## Workflow

1. **Name the build and check it runs.** Write down its version, place, and what is simulated, from the build notes. If `exploratory-qa` stopped on a failed happy path in this build, stop too, because every persona would hit the same wall. Done when the build opens on its first screen.
2. **Pick who tries it.** Seat every panel persona the release touches, two to four, and two or three test personas: the first-day novice, one for access needs such as keyboard-only or screen reader, and the slip of the finger where money or anything hard to undo is involved. An anti-persona may try, marked, to show how far the build serves someone we chose not to serve. Mark every proto-persona. If a touched group has no persona, write "nobody tried this for <group>"; never invent one. If the panel has none for access needs, say so. Done when each seat has a reason.
3. **Write the goals.** One or two per persona, from the Jobs to be done or The task in hand in their file, in their own words. A goal says what they want to be true in their day, never which button or feature. Check each against the screens: if it uses a label from the build, reword it, because it gives the answer away. For the runner only, write the end state that means finished, and where to check it. Done when the person has seen the seats and goals and said yes.
4. **Set each one up apart.** Give each persona a clean account with the data they would really have, as [the session guide](references/session-guide.md) shows. The brief holds their persona file, the goal, the build and nothing else: not the scenarios, the PRD, the expected answers, another persona's session or the purpose of the test. Done when each brief is in the log.
5. **Run the sessions.** One clean sub-agent per persona. They act one step at a time and stop when they would stop in real life. The runner logs each action and the screen it led to; never ask a persona for its reasoning or for its session word for word. At the end each persona says whether it finished, which words on the screen told it so or stopped it, and what it would do next. The runner stays quiet, and gives one hint only after a persona has said they would give up. Where sub-agents cannot be started here, hand the briefs back to the session that started this one, one file each. Failing that, run one persona after another, and write "not independent" in the report. Done when every session has ended in the log.
6. **Score each goal.** Check the end state yourself, then record one of three: **finished**, **finished with help** (a hint, or a broken rule on a test persona's card), or **gave up**. A persona who believes they finished when they did not is marked "gave up, thinking it was done", and goes first in the report, because in real life nobody would report it. Done when each goal has one result and what the persona would do next.
7. **Write the findings.** Each is where they stopped, went back or went wrong, read from the logged actions, with the words on the screen. Say what happened, and never guess why: the why is a question for a real session. Merge the same stumble from several personas into one row with every name. What a persona asks for is a finding about what they could not do, never a requirement. Then write which findings a real session must check, with whom, and what to watch for. Done when the report is at most 900 words.
8. **Check and hand over.** Check the report against the definition of done, hand it to `verify-before-send`, and write the track-record row. Offer `tests-to-bugs` to rate and file the findings. Done when the grade is pass.

**Without a browser tool**, the runner opens the build, or asks the person to, and shows the persona one screen at a time. The persona says what they would do, and the runner does exactly that and shows the next screen.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- The report's second line says the users were simulated, and by whom or what.
- It names one build, and every session ran on it.
- Every persona seated has a reason; every group the release touches but nobody played is named; at least one test persona for access needs sat, or the report says the panel has none.
- No brief held the scenarios, the PRD, the expected answers or another session, and no goal used a label from the build.
- Every goal has one of the three results, checked against its end state by the runner, and what the persona would do next.
- Proto-personas, anti-personas and test personas are marked wherever they are named.
- What a persona did or said ends "(UAT log)" with no evidence label, so it never counts as an observed fact.
- No line says users want, like or will use anything, or that the release is easy to use or accessible.
- Every finding that needs a real session names who and what to watch for.
- 900 words at most. Over that, cut the sessions that went well first; never cut a goal that was given up.

## Output contract

The report makes one call: which goals these simulated users could finish unaided on this build. It gives no release verdict; `tests-to-bugs` does that.

- **Baseline:** goals tried, and how many were finished, finished with help and given up; the build; who sat, with the marked ones counted.
- **Trade-off:** who was not in the room, and what a simulated user cannot show.
- **Confidence:** medium at most, whatever the results, because nobody real has tried it. Low if the sessions were not independent, or were run from screenshots. Real sessions would raise it.
- **Check date:** the first real sessions, or 30 days after launch. Read then: which stumbles real people had too, and which ones nobody here hit.

One row goes to `record/track-record.md`: date, `persona-uat`, the review's id, the counts, confidence, check date, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

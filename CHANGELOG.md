# Changelog

Newest first. Dates are when the work was done.

## 2026-12-29: drive keeps its edits to the request

- `drive` touches only what its contract needs. Anything else that looks wrong goes in the hand-back under "Noticed, left alone".
- In planned mode, each step of the plan carries a check, and the next step waits for it to pass.

## 2026-12-25: a repo of its own

- The factory now has its own repo, with nothing in it but the factory. Install it in Claude Code as a plugin.
- The website moved out. It reads its skill pages from here.

## 2026-12-23: M5, breadth and the runner

- Nine skills: signal-radar, win-loss, competitor-watch, discovery-wayfinder, groom-epic, review-pack, stakeholder-case, strategy-frameworks and write-skill.
- The runner in `runner/`: it takes one idea down the line with no chat, stops when it needs a person, and grades each station in a separate session. It only shows its plan unless you add `--write`.
- Proven with Claude on one invented idea, from a signal to seven stories with their tests, with nothing written outside the workspace. Codex, Gemini and opencode have not had a session.
- `story-to-tests` asks at most seven questions on their own, and puts the small ones in one table.

## 2026-12-23: M6, packages, README and cold start (without the site)

- `node scripts/package.mjs` builds every package into `dist/`: one zip of everything for agents that read `.agents/`, one zip for each skill, a starter set of 14 and an empty workspace. Nothing is released.
- The final README, with a five-minute start that a clean session followed from the tour to a graded idea and its research at an invented company.
- The workspace check lists reasoning left with no label, and holds evidence shares to two places.

## 2026-12-23: M3, end to end

- Nine skills: stories-to-build, exploratory-qa, code-qa, persona-uat, accessibility-audit, tests-to-bugs, release-notes, launch-pack and metrics-review.
- Waypoint now runs the whole line. Six stories became a small working app in `examples/waypoint/build/`, with no dependencies and invented data. It was tested, broken, fixed, released to 50 invited guides and measured over a simulated six weeks.
- One decision is reversed. A tentative time closed a date; the pilot showed that more than one close in ten was for nothing, so now it warns the guide. The lesson is a check in `grill-me`.
- New checks: test results and verdicts are read back against the test basis, and launch copy is read back against the facts. A known fault missing from what support reads fails.
- Persona sessions run one agent for each person, which sees only what that person would and logs only what it does and sees.

## 2026-12-23: M4, the brain and other tools

- Three brain skills, wiki-ingest, wiki-query and wiki-lint, with `scripts/lint.mjs` for broken links and stale pages.
- Nine industry starters: money, health, education, business software, consumer apps, marketplaces, retail, public services and hardware. Every rule names its country and its source.
- Adapters for GitHub Issues, Jira, Linear, Notion, Figma, Penpot and PostHog. GitHub Issues has been run against the real tool; the rest have not.
- Set-up tried at three invented companies in money, health and hardware, with no change to a skill during a run. Two of them are examples: `examples/ledgerline/` and `examples/carecall/`.
- The set-up interview asks 12 questions at most, down from 20, and shows its defaults as one list.

## 2026-12-23: M2, judgement and design

- Thirteen skills: behavioural-read, leadership-review, user-panel-review, design-lens-review, risk-register, domain-model, prd-to-prototype, decision-log, log-correction, and story-to-tests with its three steps, build-basis, check-basis and write-scenarios.
- Three councils, for judgement, design and leadership. A council that hears from a persona nobody has checked with a real person says so beside its verdict.
- Size limits, each with a script that enforces it: a spec 2,500 words, a story 700, a model 1,500, a test basis 2,000 and sixteen scenarios, a review 1,500, a prototype 24 screens. A grill that opens more questions than it closes stops and proposes a smaller release.
- Waypoint starts again from a short release 1 for solo guides: PRD-002, 24 clickable screens and six stories, each with a test basis. The first spec, at 31,000 words, stays in the folder marked superseded, with the decision that cut it.
- `TOUR.md` follows the new spec and opens the prototype. Waypoint's dates run on into 2027 and are simulated.
- The model, prototype and design review stations are on by default.
- The routing eval covers 36 skills and passes (98 of 100).

## 2026-12-20: M1, the core line and the flagships

- The line: eight stages and sixteen stations in `line/line.yaml`, the reversibility gate, and the files adapter.
- Fourteen skills: start-here and build-personas (the flagships), feedback-to-idea, research-brief, idea-to-verdict, convene-council, write-prd, grill-me, prd-to-stories, verify-before-send, run-the-line, check-factory, drive and factory-compass.
- Waypoint, the worked example: context, signals, a persona panel, and one idea run from research to 19 approved stories, every station graded by a separate grader. `TOUR.md` is the ten-minute tour start-here gives.
- Checks: `scripts/check-workspace.mjs` for a person's own workspace (frontmatter, links, quotes against their sources, counted evidence shares), and `count-words.mjs` and `check-set.mjs` for story sets.
- The grader rubric scales its minors rule for a set graded in one pass.
- The routing eval passes (44 of 46).

## 2026-12-20: M0, the scaffold

- The repo skeleton, licence, notice and agent instructions.
- The standards: the skill standard, house style, output contract, artifact frontmatter and grader rubric.
- `npm run check`: skill validation and the standard check, the scrub, house voice, example workspaces and the routing eval record.
- CI runs the check on every push.

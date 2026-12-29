# The contract and the hand-back

## The contract

Five parts and a plan. Every line is concrete enough that you could later say whether it was met.

| Part | What it says | Weak | Strong |
|---|---|---|---|
| **Goal** | The end state, in one sentence | "Improve onboarding" | "A PRD for guide calendar sync, ready for grilling" |
| **Scope** | What is in, and what is out | "The calendar stuff" | "In: two-way sync for guides. Out: traveller calendars, pricing" |
| **Done when** | Observable checks, from `completion-criteria.md` | "Looks good" | "Problem, users, metrics with baselines, scope, rules and open questions present; graded pass" |
| **Constraints** | What must not change, be invented, exposed or lost | "Be careful" | "Do not edit approved PRD-002; use only the November interviews" |
| **Waits for you** | Each Amber or Red action foreseen | "Nothing" without checking | "Writing the idea to the team's tracker (Amber)" |
| **Plan** | Skills in order, and the mode | "Do it" | "feedback-to-idea, then idea-to-verdict; planned mode" |

## The playback

Ten lines at most. The person should be able to say yes or fix one line.

```text
Goal: turn the three guide interviews into ideas, de-duplicated against what we have.
In: signals/2026-11-18-guide-interviews.md. Out: traveller signals.
Done when: each idea has problem, hypothesis, metric and a source; no duplicates; graded pass.
Constraints: change nothing that is approved.
Waits for you: nothing; all of this is workspace drafts.
Plan: feedback-to-idea on the interviews. Direct mode.
One question: the interviews mention payouts twice. Separate idea, or part of IDEA-002?
I'd keep it separate. Go?
```

For a small, obvious task: "I'll rename the persona files to the slug rule and update their links. Go?"

## Working modes

Pick the lightest mode that fits, and say which in the plan.

| Mode | When | How |
|---|---|---|
| Direct | The ask is plain, the scope has edges, and it fits in this session | Do it |
| Planned | Several connected steps or outputs | The plan is the checklist, each step with its check (below) |
| Exploratory | Nobody yet knows which option is best | Compare options, separate fact from judgement, and land on a recommendation |
| Long | A measurable end, several stages, a risk of stopping halfway | Keep the contract at the top of each reply and work until done or blocked |
| Repeat | The same operation over many items | Set a maximum count and a stop rule; check each pass made progress |

In planned mode, each step names something you can look at to know it worked:

```text
1. Pull the payout complaints from the interviews → verify: each one quotes its line in the source file.
2. Merge them into IDEA-002 → verify: the idea lists every new source, and nothing else in it changed.
3. Recount the evidence share → verify: the figure matches the labels when counted again.
```

"Check it looks right" is not a check. If a check fails, fix that step before starting the next.

A repeat with no maximum, or an exploration with no recommendation at the end, is unfinished work.

## When to ask

Ask only when the answer is not in the conversation, the workspace or the files the request points at, and one of these holds:

- it would change the result materially;
- it is a personal or strategic call that belongs to the person;
- it would trigger an Amber or Red action.

Otherwise make the low-risk, reversible choice and state it in the contract. Doubt alone is not a reason to ask.

## The hand-back

```text
Completed: two ideas filed and one merged into IDEA-002.
Outputs: ideas/IDEA-003-guide-payout-timing.md, ideas/IDEA-004-weather-cancellations.md;
IDEA-002 gained one source.
Verified: each idea checked against its done-when lines; verify-before-send GRADE: pass LIGHT: green.
Noticed, left alone: one interview quote is credited to two different guides.
Waiting for you: nothing.
Limits: the weather idea rests on one interview, so its evidence share is 0.33.
```

Leave out "Noticed, left alone", "Waiting for you" or "Limits" only when there is truly nothing to say. Never close with an offer of more help; the hand-back is the end.

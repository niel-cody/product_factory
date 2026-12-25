# The set-up interview

The question bank for stage 2. It runs on the `grill-me` engine: one question at a time, each with a recommended answer and the reason, so the person can say "yes" more often than they type.

## Rules

- **Signals first.** Before asking anything, read `signals/` and pre-answer what you can. Show a pre-answer as "From `signals/<file>`: <answer>. Right?" A confirmed pre-answer is evidence. So is a first-hand fact about the person's own work, quoted with their name and the date. What they believe about customers, the market or the future is an assumption until a signal backs it.
- **Who first.** Question 1 is always who is setting up, because the role changes which questions follow (see `roles.md`).
- **Order by risk.** After question 1, ask the branch where a wrong answer would cost most: usually users, then strategy.
- **One challenge.** If an answer contradicts an earlier one or a signal, say so plainly once, then accept the person's call and record both.
- **Park, don't stall.** "I don't know" is an answer. Park it with an owner and a date and move on.
- **Ask twelve at most.** The questions marked with a star. Default the rest from the table, show those defaults in one list, and ask "Change any?" once. Ask an unstarred question only when an answer shows its default would be wrong, and drop a starred one a signal has settled. A first-time user should reach something of their own before they tire.

## The bank

| # | Branch | Question | Look first in | Recommended answer if nothing better | Writes to |
|---|---|---|---|---|---|
| 1* | Who | Who is setting this up: a product manager, a founder without one, a designer, an engineer, or a leader rolling it out to a team? | how they asked | Product manager | `setup_role` |
| 2 | Who | Who else will use this workspace in the next month? | the role answer | Just you for now; add people later | config, team mode |
| 3* | Product | What is the product called, and what does it do, in one sentence? | signals, any README | none: ask | `product`, brief |
| 4* | Product | Who uses it and who pays for it? Are they the same people? | signals, support threads | Name the two groups even if they overlap | brief |
| 5* | Product | What stage is it at: an idea, early with first users, live, or scaling? | signals, metrics | Early | brief |
| 6* | Product | What problem does it solve that people would notice if it vanished tomorrow? | interviews, reviews | The most repeated complaint in signals | brief |
| 7* | Industry | Which industry is it in? | product answer | The nearest starter in `verticals/`, if one exists; otherwise `custom` | `vertical` |
| 8* | Industry | Does it touch money, health, personal data, safety or regulation? | the starter's `risks.md`, if one exists; otherwise signals | Yes to anything the starter or the signals flag | strategy, line |
| 9 | Users | Which groups of people use it differently enough that one design would not suit both? | signals | The axes the starter suggests, if one exists; otherwise the splits the signals show | personas |
| 10 | Users | What do you know about them from real contact, and what is your belief? | signals count | Mostly belief, so interview mode for personas | personas mode |
| 11* | Strategy | What is the one goal for the next six to 12 months, and the number that shows it? | strategy notes in signals | One goal, one number, one date | strategy |
| 12* | Strategy | Which two or three bets serve that goal? | ideas in signals | The two most repeated themes in signals | strategy |
| 13* | Strategy | What will you not do this year, even if a customer asks? | strategy notes | One thing, said out loud | strategy |
| 14 | Strategy | What constraint shapes everything: time, money, people, rules? | team answer | Time | strategy |
| 15 | Team | Who owns which part of the line, and who approves Amber actions? | team answer | You own every station and approve every Amber | config |
| 16* | Tools | Where do ideas, documents, designs and numbers live today? | tools the agent can reach | Files for all four | `adapters` |
| 17* | Line | Do you build software, or does the work end in a policy, a pilot, a service or a physical product? | product answer | Software: the full line. A physical product: the full line, where build means a sample or first batch, a frozen design or a production run always stops for a person, and each version has its own release | `line.yaml` |
| 18 | Line | Which stations would you never use? | role, product stage | None; switch off later if a station never earns its place | `line.yaml` |
| 19 | Gate | Is there anything that must always stop and ask, beyond the defaults? | the starter's `risks.md`, if one exists; otherwise answer 8 | No: publishing, sending, deleting and spending already stop | `reversibility.yaml` (stricter only) |
| 20 | Teach | Do you want each step explained as it runs? | role | Yes for founders and newcomers; no for experienced PMs | `teach` |

A gate answer can only make the gate stricter at set-up. Making anything Green beyond workspace drafts is earned on the ladder, never set in the interview, because trust comes from the record.

## The record

Write the interview to `factory/runs/RUN-<date>-<n>/interview.md`, its own file, so the grader can read the person's answers without the run's `input.md`, which it never sees:

```markdown
# Set-up interview: <product>

Date: <YYYY-MM-DD>. Role: <role>. Started: <HH:MM>. Finished: <HH:MM>.

| # | Question | Recommended | Answer | Source | State |
|---|---|---|---|---|---|
| 3 | What is the product called... | none | Waypoint: ... | person | resolved |

## Defaulted
- <question>: <default>, because <reason>

## Parked
- <question>: owner <person>, by <date>

## Contradictions surfaced
- <answer> against <signal or earlier answer>: <what the person decided>
```

State is one of `resolved`, `parked` or `defaulted`. Every row has a recommended answer, even if it is "none: ask", so the grader can check the engine was used.

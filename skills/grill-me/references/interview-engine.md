# The interview engine

How the factory questions a person, one question per turn. `grill-me` is built on it, as are the other skills that interview: `start-here` during set-up, `build-personas` in interview mode, and `build-vertical`. A skill that uses the engine links here and writes down only the parts that differ.

## Who brings what

| Part | Comes from |
|---|---|
| The branches, or the list of things to find out | The calling skill |
| The sources to read before the first question | The calling skill |
| Where each answer lands | The calling skill |
| A stop rule of its own, if it needs one | The calling skill |
| How a question is worded and laid out | The engine |
| Which question comes next | The engine |
| When a branch counts as closed | The engine |
| The default stop rule and the record | The engine |

## The rules

1. **Ask one thing per turn.** Every answer reshapes the next question, and a batch of questions gets a half answer to each.
2. **Put a recommended answer on every question**, with a one or two line reason. People respond to a proposal far faster than they write from a blank page, and anyone who disagrees will say so.
3. **Offer genuine choices.** Where a choice exists, give two to four options someone could really pick, and leave room for an answer of the person's own. A straw man costs a turn and teaches the person not to trust your options.
4. **Look it up first.** Settle what you can from the workspace (`context/`, `signals/`, `decisions/`, and the links on the subject itself), then put that answer to the person to confirm, naming the source. Only ask outright what no source answers and what alters the next step.
5. **Leave settled questions alone.** Read `decisions/` and earlier records before starting, reversed decisions first. If a decision already answers it, do not ask it; if a decision was reversed, do not reopen it by stealth.
6. **Show progress.** Give the branch name and position, such as "Scope, branch 3 of 7". People stay the course when they can see the end of it.
7. **Push back once, then let it go.** If an answer is thin, goes round in a circle or clashes with something said earlier, name the exact problem and ask again. If the person sticks with it, log it as their call and carry on. You are there to test the plan, not to win the argument.
8. **Reopen what an answer breaks.** After each answer, hold it against every earlier answer in the interview and every decision it touches. If it clashes with one, name the clash and make it the next question, before any new branch, so the record never contradicts itself.
9. **Label each answer.** Backed by a source, it is evidence. Reasoned from evidence, it is an inference. Resting on nothing, it is an assumption, logged with the test that would prove or kill it.
10. **Close each branch properly.** A branch closes when it is decided, or handed to a named owner with a date. "Later" or "we'll see" does not close it; ask who will settle it and when.
11. **Keep each turn small.** The question, its options and the recommendation come to roughly 80 words. Detail belongs in the record.
12. **Write it down before anything happens.** Nothing decided in the interview is acted on until the person has read the record and agreed it says what they meant.

## Which question comes next

- **The root before the leaves.** Open with the decision the rest depends on, often whether the thing the plan takes for granted exists yet. Settle a detail before its root and the root will unsettle it again.
- **Then the riskiest branch.** Rank the rest by how unsure the answer is and how much it would change. Easy branches come last, or get settled from sources with no question at all.
- **Keep branches separate.** Finish users before scope, and scope before rules. Answers that mix them are hard to log.

## Default branches

Trim to what the subject actually touches. A calling skill swaps in its own list.

| Branch | Settled when we know |
|---|---|
| Goal | The result this is meant to cause, and the sign that it has |
| Users | Which personas it serves, and which it deliberately leaves out |
| Scope | What the first version holds, what it leaves out, and what everyone assumes another team will handle |
| Evidence | Why we believe it is worth doing, and how solid that belief really is |
| Risks | What could break it: money, safety, personal data, regulation, operations, people |
| Dependencies | What has to be in place before it can start, with an owner against each |
| Delivery | The sequence, who owns each part, and what goes first if the deadline slips |
| Measurement | The signal that shows it worked, where it is read, and on what date |

## How a question looks

```
**Scope** (branch 3 of 7)
In the first version, does Waypoint only read the guide's calendar, or also write trips into it?

A. Read only. Busy dates are blocked; guides keep adding trips to their own calendar by hand.
B. Read and write. No copying either way; needs write access, which some guides will refuse.

Recommended: A. Five of six guides copy availability by hand, so blocking is the pain
[E: signals/2026-11-18-guide-interviews.md], and the strategy limits sync to busy and free
times [E: context/strategy.md]. Trade-off: guides still type trips into their own calendar.
Your call, or give me your own answer.
```

## When to stop

Stop once every branch is closed, or as soon as the person asks to. Once the tree is covered, do not add questions that would change nothing: a short interview that found the weak spots is worth more than a long one that visited every corner. If the person stops early, the record marks every branch not yet covered as open, so no one mistakes it for finished.

## The record

Each interview ends with a written record the person signs off. `grill-me` uses the layout in `grill-record.md`. Other skills put the answers wherever they keep them (a config file, a persona, a vertical starter) and keep a short log with four columns: the question, the recommendation, the answer, and whether the recommendation was taken, changed, overruled or deferred. Keep the overrules: when the same recommendation is overruled the same way twice, that is a correction to the skill.

## Teach mode

When `.factory/config.yaml` sets `teach: true`, follow each closed branch with one line: why the branch mattered, and what a strong product person listens for in the answer.

# Teach notes: check-basis

One note per workflow step. In teach mode the skill adds the step's note after it runs. The site's Learn page for station 10 draws on this file.

## 1. Set the inputs

- **What it did.** Took only the story and the basis, and set aside anything else it was handed.
- **Why it matters.** A checker who has read the doer's plan checks the plan's reasoning, not the work.
- **What to watch for.** A checker given "helpful context". That context is usually where the misses hide.

## 2. Read the sources, without the basis

- **What it did.** Wrote its own list of what must be true before looking at the basis.
- **Why it matters.** Read the basis first and you agree with it. Read the sources first and you notice what it left out.
- **What to watch for.** An own list that matches the basis word for word. That can mean a good basis, or a checker that peeked.

## 3. Open the basis: staleness first

- **What it did.** Compared the version of each source the basis read with the version now.
- **Why it matters.** A rule that changed after the basis was built makes every claim citing it suspect. Checking those claims against the old text wastes the pass.
- **What to watch for.** A PRD edited after the stories were cut. The stories may be stale too, which is a question for the owner.

## 4. Match every statement

- **What it did.** Marked each claim matched, missed, unsupported, wrong or stale, with evidence beside each.
- **Why it matters.** A quote that carries half a claim looks right and tests half a promise.
- **What to watch for.** A rule that bars storing, showing and exporting, turned into a claim about storing alone. Dropped verbs are the commonest miss.

## 5. Hunt the gaps

- **What it did.** Asked each criterion what is refused, where its edges are, who may do it, what changes over time, and what it touches downstream.
- **Why it matters.** These are the questions a tester asks after the build. Asked now, each costs one reply.
- **What to watch for.** Money and permissions. A criterion that moves a value or decides who may act and has no negative is the gap most likely to ship as a bug.

## 6. Classify each gap

- **What it did.** Sorted each gap: a proposed criterion where a source says what is expected, a question where none does.
- **Why it matters.** A proposal with a source behind it is a quick yes. A proposal with none is a new decision, and the owner should see it as one.
- **What to watch for.** A proposed criterion whose oracle is "what the build does today". That is not an oracle.

## 7. Rank and write

- **What it did.** Put the questions in order of consequence and named the criteria that can be tested with real values today.
- **Why it matters.** The owner answers the top of the list first. The builder knows what can start now.
- **What to watch for.** A long list of low-consequence questions above one about money. Reorder it before it reaches the owner.

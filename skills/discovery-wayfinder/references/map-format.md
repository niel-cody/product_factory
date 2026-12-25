# The map and its questions

## The map: `ideas/maps/<slug>/map.md`

```markdown
# Map: <theme>

**Where we are going:** <one or two lines>
**Owner:** <a person>. **Last session:** <date>. **Next:** [<question>](<nn>-<slug>.md)

## Decided so far
- [<question>](<link to the decision or question file>): <the answer in one line>

## Open questions
| # | Question | Type | Waits on | Needed by |
|---|---|---|---|---|

## Fog
- <a phrase: what we can tell is coming, and what would make it sharp>

## Out of scope
- <what, and why it is past the destination>
```

- **Fog or out of scope?** Fog lies on the way and will become a question. Out of scope lies past the destination and comes back only if the destination changes.
- **One wording.** The map uses the question file's own words, so a reader never wonders if there are two.
- **Waits on** names question numbers, or an outside event with its date. "Nothing" means it can be taken today.
- A fact in the map or a question is labelled as `standards/artifact-frontmatter.md` says.

## A question: `ideas/maps/<slug>/<nn>-<slug>.md`

```markdown
# <nn>. <the question, one sentence, ending in a question mark>

**Type:** <type>. **Waits on:** <numbers, or nothing>. **Who can answer:** <a person or role>. **Needed by:** <date>. **Taken:** <date, or no>

**Why it matters:** <what changes with the answer>
**What we know:** <two or three labelled facts>
**Recommended:** <an answer, its reason and its cost; interview questions only>

## Answer
<added when settled: the answer, who gave it, the date, what it opened>
```

## The five types

| Type | Use it when | Who settles it |
|---|---|---|
| Interview | It turns on what someone wants, will accept or will pay. The default | The person, by `grill-me`'s way of asking |
| Research | The answer is out in the world or in documents | The agent, through `research-brief` or a short read |
| Evidence | A count in our own data would settle it | The agent, if the data is there; otherwise ask its keeper |
| Prototype | Nobody can say until they see it | The agent makes one rough screen; the person reacts |
| Task | Something has to happen first, such as access or an adviser's answer | The person who can do it. The answer is what was learned |

## Is it sharp?

| Fog | Sharp |
|---|---|
| "Sort out permissions" | "Can an office see when its guide is busy, or only that a trip is closed?" |
| "Pricing for teams" | "Do we charge by seat or by site?" |

A sharp question has answers you can list, and someone who could choose between them.

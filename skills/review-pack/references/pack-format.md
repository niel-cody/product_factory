# The pack format

One file: the front page, then a page a decision, then the change log. Each page starts with a level-two heading so it can be lifted out on its own. Source labels do not count towards the word limits.

It is saved as `ideas/REV-<n>-<slug>.md`, because the slice it reviews is the backlog. Frontmatter as `standards/artifact-frontmatter.md` sets, with `type: review`, `station: verdict`, `graded: none`, and `evidence` counted from the labels.

## The front page (200 words)

```markdown
**For:** <meeting, date>. **In the room:** <roles>. **From:** <owner>

| # | We need you to decide | We recommend | By |
|---|---|---|---|
| 1 | <one sentence> | <the answer, in a few words> | <date> |

**Why this order:** <one line: what closes first, and what is lost>

**Not in this pack**
- <item>: <what it lacks; for a verdict, its date and confidence>. Comes in when <what>.
```

## A decision page (250 words)

| Part | What goes in it |
|---|---|
| The decision | One sentence ending in a question mark, answered by yes, no or a choice |
| We recommend | The answer and the main reason. Confidence, no higher than the lowest thing it rests on, which is named, and what would change it |
| The evidence | Three to five labelled lines, today's figure first, each with its strength |
| What it costs, and what we stop | What starts the day after a yes, and who does it. Money, people's time and what waits. If the price is unknown, say so |
| The strongest case against | Two to four sentences its author would sign |
| If nobody decides | What happens by default, and when |
| Who decides, and by when | A role in the room and a date. A target is set before its result is known. Then the check date, and what will be read |

## Evidence strength

| Strength | Means |
|---|---|
| Strong | Measured in our own data, or two independent sources agree |
| Fair | One good source, or a small sample |
| Weak | One person's word, or our own reasoning |

The strength sits on the line, not only on the page, because a page with one strong line and three weak ones is weak.

## Phrases to fix

| Written | Better |
|---|---|
| "Discuss the outfitter roadmap" | "Do we hold outfitter work until the pilot is read?" |
| "Note progress on sync" | Leave it out |
| "There is no real downside" | Ask the person who disagrees |
| "Approve in principle" | Say what starts on Monday if they say yes |

A meeting shown to screens rather than on paper still gets this file. Slides are made from it by hand or by another tool, and add nothing to it.

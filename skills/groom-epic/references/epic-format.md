# The epic format

| Part | Holds | Limit |
|---|---|---|
| What | What people will be able to do that they cannot today. A link to the spec | 1 to 3 sentences |
| Why | The pain, with a figure and its source, and what it costs to leave it | 2 to 4 sentences |
| Who it is for | The people it serves, then who it leaves out | 1 or 2 lines |
| Definition of done | Outcomes a person can check | 4 to 7 lines |
| Decisions | What changed the scope, the shape or the date. Newest first, with a date and a link | 1 line each, 6 at most |
| History | The old text, collapsed and dated | No limit |

## The template

```markdown
**What.** <text> [Spec](<link>)

**Why.** <text>

**Who it is for.** <text> Not for: <text>

**Done when**
- [ ] <outcome>
- [x] <outcome> ([evidence](<link>))

**Decisions**
- <date>: <what was decided, and what it changed> (<link>)

<details><summary>History: the description before <date></summary>

<the old title, then the old text, word for word>

</details>
```

If a tool cannot collapse text, put the history in the item's first comment and link to it from the last line.

In files, frontmatter goes above it: `id: REL-001-epic` (three digits), `type: release`, `station: stories`. In a tracker, any block the adapter keeps at the top stays as it was.

## Outcome or criterion

| Not this | This | Because |
|---|---|---|
| "The connect screen shows the privacy text" | "Guides connect without help" | The first is one story's test |
| "All stories done" | "Double-bookings halve over six weeks" | Work can finish with nothing better |
| "Guides are happy" | "40 of 50 are still connected at week six" | Someone has to be able to check |

Each outcome stands alone: name the group it counts, because "their" borrows the group from the line above.

An outcome may come after the release. The epic stays open until it is read.

## Which decisions earn a line

Ask what someone joining would get wrong without it. "Solo guides only, outfitters later" stays. "Button renamed" goes. A reversed decision shows only as the one that replaced it; the history and the decision's own file hold the rest.

## Titles

`<what it gives> to <outcome>`, or the outcome first. "Calendar project phase 1" says neither. "Read solo guides' calendars to halve double-bookings" says both.

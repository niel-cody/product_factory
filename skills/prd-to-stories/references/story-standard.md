# The story standard

What counts as a story, how to slice a PRD and how to name each slice. What goes inside a story is in `story-contract.md`.

## Four tests

A story answers yes to all four. Run them while cutting; only the size goes in the file.

| Test | Ask | A no means |
|---|---|---|
| **Watch** | Once built, can the owner see it running with nothing else added? | It is a layer or a fragment: fold it into the story it serves |
| **Stop** | Could the team halt after this and leave something small but whole, with no words on screen that only a later story makes true? | It is half a feature: cut along the flow instead |
| **Five days** | Can it be built in five working days or less? | Slice again |
| **One session** | Can one coding-agent session load the story, the rules it cites and the code, and still have room to write and test? | Slice again |

S is up to two days, M is three to five. Above M is not a story yet. The size is an estimate with a confidence in the plan; the team gives the real one. Where no clean slice exists because something is unsettled, ask it as an open question with an owner and a date.

## Slicing

Start with the **walking skeleton**: the leanest path a person can take from first step to last, touching every layer thinly. Then try these cuts, in this order. The examples are a solo guide's calendar closing a departure.

| Cut along | Example |
|---|---|
| Steps in the flow | Connect the calendar, then close a departure, then remove the calendar |
| Rules | The plain overlap, then a departure the guide also closed by hand |
| Happy, then unhappy | The read works, then the calendar cannot be read |
| Kinds of data | One calendar, then several |
| Simple, then complex | One-day departures, then trips over several days |

- **Slice through the layers, never along them.** Front end, back end and data are tasks inside a story.
- **No behaviour in two stories.** If two change the same one, merge them or cut again.
- **Order is fine.** A story that waits on another lists it in `links` and says so in its brief.
- **Nothing left behind.** Every rule, scope line and row of "Who may change it" in the PRD is in a story: a row gets a criterion for who may, who may only look, and what the refused person reads. One that fits none is raised with the PRD's owner.
- **Only this release.** People or behaviour the PRD leaves for later get no story. A story already cut for them is held with `release: n`.

When two cuts both work, take the one where any story could be dropped without harming the rest.

## Titles

A verb first, four to ten words, one outcome, and it would read well in the release notes.

| Weak | Better |
|---|---|
| Calendar sync API [backend] | Close a departure when the guide's calendar is busy |
| Calendar settings screen | Not a story: part of "Show the guide when their calendar was last read" |
| Implement blocking and alerts | Two stories: one closes the departure, one tells the guide |

An "and" in a title usually hides two stories.

## The story line

One sentence, in either form:

- "As <persona>, I want <action>, so that <gain>."
- "When <moment>, I want <thing>, so I can <result>."

Use a persona from `context/personas/`, and mark a proto-persona as one. Never write "user". For someone the panel does not hold, use the role as the PRD names it, marked `not a panel persona`. The gain promises no more than the criteria deliver. A system is the person only when it truly consumes the result.

## Modes

| Mode | Input | What the skill does |
|---|---|---|
| **Cut** | A grilled PRD with no stories | Slices the whole release, walking skeleton first |
| **Groom** | One existing story | Brings it to the contract. If it fails a test above, proposes a re-cut instead |
| **Re-cut** | Stories split by layer, or grown past the limit | Writes new stories and says which old ids each replaces. An approved old story becomes `superseded` with a link, and stays |
| **After a PRD change** | A line in the PRD's change log | Finds each story citing the changed rule, and changes only the criteria and rows it alters, shown before and after |

A draft nobody has approved is rewritten in place under its own id.

## Who owns what

| Role | Owns |
|---|---|
| PRD owner | The rules, the scope and what is out |
| Story owner | The criteria, the examples and the first draft of the brief |
| Builders | The estimate, the tasks and every question of how |
| Tester | Signing off the tests, with the owner, before anyone builds |

# Test personas

A test persona is a part for a tester to play, whether the tester is a person or an agent. It says what the character is here to get done, how they take in a page, what is in their hands, what pulls them away, and the point where they give up. The QA skills cast them: `persona-uat`, `exploratory-qa` and `accessibility-audit`.

Treat them as tools for testing, not as findings about customers. Each one borrows from a panel persona and adds only the behaviour a test needs. They never count towards the panel. What they turn up narrows the search for problems; it never signs a release off. Only real people can do that.

## The five types every panel gets

Ground each type in whichever panel persona suits it best. Add a sixth only when a surface needs a behaviour none of these five covers. The common one is a **bystander**: someone else who picks up the phone or reads the screen, and learns what they should not.

| Type | Their situation | Their habits on a page | What they tend to expose |
|---|---|---|---|
| **Rushed expert** | Could do the work asleep, and is running late | Hunts for words they already know, ignores help text, reaches for shortcuts, assumes the old tool's ways still hold | Renamed labels, added confirm steps, shortcuts that went missing, steps with no way round |
| **First-day novice** | Has never done this job or seen this product, and has nobody nearby | Takes every word at face value, guesses when lost, halts at any term of art | Jargon, no clear next move, empty screens with no hint of what to do |
| **Keyboard-only user** | Works without a mouse, from choice or need | Moves with Tab and Enter, and needs to see where focus sits and for the order to follow the page | Focus that gets stuck, focus that cannot be seen, controls that need a pointer |
| **Screen-reader user** | Listens to the page instead of looking at it | Jumps by heading, region and label | Controls with no name, pictures with no text alternative, changes of state that go unannounced |
| **Slip of the finger** | Worn out, half paying attention, holding something | Taps twice, presses back, opens a second tab, leaves halfway through a save | Duplicate records, work that vanishes, saves left half done, nothing to undo with |

The keyboard and screen-reader runs are aids, not verdicts. Sessions with people who rely on those tools every day still have to happen.

## Writing a card

Each card lives at `context/personas/test-<slug>.md`. Its frontmatter carries `type: persona`, `set: test`, a `PER` id of its own, and `links` to the panel personas it borrows from. The title is "<Type>: <role-led name>", 65 characters at most, repeated exactly in the H1.

Labels go only on the lines marked `<label>` below: the task, the meanings, the habits, how they read a page, the setting, patience, limits and each stall point. The sketch, "Built from", the tester's rules, what the card tends to find, the validation plan and the change log are metadata and carry none.

```markdown
# <Type>: <role-led name>

> <Their screen habit as a short sketch, nine words at most.>

## Built from
| Panel persona | What this card borrows |
|---|---|
| PER-<n> | <the lines taken from it> |

## The task in hand
<What they came to finish this session, said the way they would say it.> <label>

## What they expect things to mean
<Their reading of the product's terms and objects.> <label>

## Habits they bring
<The tool or routine they used before and the lessons it left. "None" is allowed.> <label>

## How they take in a page
<Reads it all, skims, guesses, or stops to ask.> <label>

## Setting
<Device, input method and surroundings: office desk, van, shop counter.> <label>

## Patience
<The time they will spend before giving up, and what pulls them away.> <label>

## Limits on input and perception
<Any constraint, or "nothing beyond the setting".> <label>

## Where they stall
1. <The point they get stuck, most serious first> <label>

## Rules for the tester
While playing this card, do not:
- <an action out of character for them>
If a rule is broken, say so. The task can then pass only as "with help".

## What this card tends to find
- <a kind of finding>

## Validation plan
- Checked against: <the real sessions that would confirm or correct the card: who, how many, doing what>. A card that predicts wrongly twice is rebuilt or retired.

## Change log
- <YYYY-MM-DD>: <what changed>, because <evidence>. Approved by <person>.
```

Most labelled lines on a card carry `[A]` or `[I]`, taken from the panel persona behind it. The 0.60 evidence bar does not apply, because the card is a deliberate testing device: it needs no "Proto-persona:" prefix and no validation plan beyond the one above. Even so, set `proto: true` in its frontmatter whenever it falls under 0.60, recomputed after every relabel, so nobody passes it off as research. The README adds "(proto)" after its name; the card itself does not.

## Choosing who tests

Cast three to five cards for each test run. Name the cards you left out and give the reason.

1. A novice reader every time. Confusion is the commonest failure, and an expert tester will not notice it.
2. A rushed expert whenever the work takes the place of an older tool or routine.
3. The keyboard and screen-reader cards on every accessibility pass.
4. The slip of the finger whenever the flow moves money, changes permissions, or does something hard to reverse.

## When a real session proves a card wrong

Update the card. Propose the change with the evidence attached (which session, and the participant by role, never by name), and make it once the person agrees. If a card gets its predictions wrong twice, rebuild it from the real sessions or mark it retired. Never delete it.

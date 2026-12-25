# The persona template

One template for every persona: panel members, buyer and blocker seats, and the anti-persona. Test personas use the card in `test-personas.md` instead. Fill every section. A section with nothing known says so, labelled `[A]`, and lists what would fill it; an empty section hides a gap.

## Frontmatter

```yaml
---
id: PER-001
type: persona
title: The solo guide running weekend trips
status: draft
station: context
owner: <a person>
links: []                      # other personas this one works with, sells with or hands off to
sources: [signals/2026-11-18-guide-interviews.md]
evidence: 0.71                 # [E] labels over all labels, two places
updated: 2026-12-20
graded: none
light: green
set: panel                     # panel | seat | test | anti
proto: false                   # true when evidence is under 0.60
cell: solo-weekend             # the grid cell from context/segments.md
last_validated: 2026-12-20     # last date real evidence was checked against it
evidence_count: 4              # distinct source files cited by [E] labels
---
```

- `title` is role-led, at most 65 characters, counting any prefix such as "Proto-persona:". Put a title with a colon in quotes, or the frontmatter will not parse. Never a real person's name. The H1 repeats it exactly, and the README uses the same words, swapping the prefix "Proto-persona:" for "(proto)" after the name.
- `last_validated` is the date evidence was last checked against the persona. For an interview proto-persona, it is the day it was written, so the 90-day clock starts and the validation plan is chased.
- `evidence_count` counts distinct source files, not labels, because ten lines from one interview are still one person's view.

## Body

Keep every section heading below, word for word and in this order; the workspace check fails a panel, seat or anti persona that drops or reorders one. A section with nothing known says so with a label rather than going.

```markdown
# <Name, or "Proto-persona: <name>">

> <One line: who they are and what they are trying to get done.>

Built from:
- <one source per line: the file, and the items in it this persona rests on (tickets 48266 and 48412)> [E: <that file>]

## Snapshot and grid position

- Role and setting: <what they do, where, with whom> <label>
- <Axis 1 from segments.md>: <position> <label>
- <Axis 2>: <position> <label>
- <Axes 3 to 5>: <position> <label>
- Cell: <cell id>. Neighbours in the grid: <persona ids>

## Jobs to be done

- When <situation>, I want to <motivation>, so I can <outcome>. <label>
  (three to five)

## A day in the life under pressure

The worst day, not the demo. Six to ten beats with times.

- <time>: <what happens, what goes wrong, what they do> <label>

## Goals

- <goal in their own terms> <label>  (three to five)

## Frustrations

- <specific frustration, with the moment it bites> <label>  (three to six)

## The measures they are judged on

- <the number someone checks: who checks it, how often> <label>

## What makes them switch or quit

- <the trigger that makes them look elsewhere, or walk away> <label>

## How they talk

- Words they use: "<a word or phrase that sits inside quote marks in the signal>", and what they mean by it [E: <signal path>]
- "<quote from a signal, word for word, stripped of anything identifying>" [E: <signal path>]
  (two or three quotes; none in interview mode, where the line says so)

## Power over the decision

- Can decide alone: <what> <label>
- Influences: <what> <label>
- Can block: <what, and on what grounds> <label>

## Evidence and gaps

- Evidence share <n>, from <evidence_count> sources. <the strongest and weakest sections>
- Gaps: <what is not known yet, section by section>

## Validation plan

Required when `proto: true`. Optional otherwise. Metadata, not claims: its lines carry no label and do not count towards the evidence share.

- Talk to: <role and cell>, at least three people. Find them: <where>
- Five questions, each about something they did, not something they might do:
  1. <question>  Confirms or kills: <assumption>
  2. ...
- Done by: <date, at most 90 days on>

## Change log

Metadata, not claims: no labels, and outside the evidence share.

- <YYYY-MM-DD>: <what changed>, because <evidence>. Approved by <person>.
```

## Labelling rules

- `[E: path]`: the line says what the cited signal says. The path exists in the workspace.
- `[I]`: reasoned from evidence. The sentence carries the reasoning ("Books on Sundays, so likely plans the week ahead").
- `[A]`: believed, not yet tested. Fine to have; dangerous to hide.
- One label per line. A line that mixes a fact and a guess is two lines, and a line resting on two files is two lines.
- A count or percentage is evidence only if the signal holds the raw numbers, so the grader can recompute it.
- Quotes are word for word, with any cut marked `...`. "Words they use" holds only words that sit inside quote marks in the signal; a phrase the writer coined is `[I]`.
- A person's answer counts as evidence only when the artifact quotes it word for word: `Sam Rivera answered: "Drop risk of terrain."` `[E: Sam Rivera, 2026-12-02]`.
- A composite's "Built from" list names only items whose person fits this persona: a family's ticket belongs to the family persona, not the solo traveller, even when it is in the same file.
- A claim about every case ("every family in the signals") is checked against every signal file the persona cites. "Unprompted" is written only where the source says the point was not asked for.
- Relabelling changes the share: recompute `evidence` after every relabel, and let `proto` follow it.

## The anti-persona

Same template, `set: anti`. Add a section after the snapshot: **Why we do not build for them**, with what serving them would cost the panel. The anti-persona is a decision, so it links to the decision file that made it, or to `context/strategy.md` where the "will not do" line lives.

## Buyer and blocker seats

Same template, `set: seat`. Weight **Power over the decision** and **The measures they are judged on**; a seat may be short on the day in the life. Every seat states whether it pays, signs or can say no, because councils seat them by that role.

# Report format

`win-loss.md` is a dated log in the run folder, not an artifact on the line, so it carries no id. Label its claims as `standards/artifact-frontmatter.md` sets out.

## The four drivers

| Driver | It is this when | Not this |
|---|---|---|
| Product fit | It does not do what they need, or does it badly | They could not find out that it does: that is sales experience |
| Sales experience | How we answered, showed, set up or followed up | A named person. Code the event, never who did it |
| Price or packaging | What it costs, how and when money moves, what is bundled | "Too expensive" for something that lacks what they need: that is product fit |
| Competitor | Something about the rival itself: a relationship, a name they trust, a deal only the rival could offer | A feature the rival has and we lack: that is product fit |

In a win, the driver is what tipped it our way. Two drivers seem equal: take the one the customer raised first, and say so in the deciding words.

## The coded file

`coded.csv`, one row for each deal: `id,driver,backing,because`, and where needed `,cause,cause_from`

- `driver`: `product fit`, `sales experience`, `price or packaging`, `competitor` or `unclassified`
- `backing`: `backed` or `recorded only`
- `because`: up to 12 words, from the note or a fact in the file
- `cause`: optional, two or three words, spelt the same each time; `cause_from`: `said` or `our reading`

The deals file needs `id`, `outcome` (`won` or `lost`) and `recorded_reason`. Rename columns in a copy, never in the export.

## The report

```markdown
# Win-loss, <from> to <to>

**Answer:** <the main reason we lose, with its count, and what the recorded reasons would have told us>
**Baseline:** ... **Trade-off:** ... **Confidence:** ... **Check date:** ...

## What this data can tell us
<Deals, window, notes, blanks. What it can answer. What it cannot.>

## Drivers
| Driver | Recorded, losses | Tested, losses | Of which backed | Tested, wins | Reading |
<One line under it: what the most common recorded reason became.>

## By <each split agreed>
<One line for each group: won, lost, and what it lost on.>

## Patterns
<Each: how many said it, how many are our reading, what is underneath, which idea covers it, what that idea will not reach.>

## Watch items
<Below the count, one line each.>

## Since the last report
<Same drivers, then and now; or "first report".>

## Interviews to ask for
| Deal | Why this one | What it would settle |
```

Recorded reasons rarely share the four names. Map them once, under the table ("their 'product' is our product fit"), and leave "other" and blanks as unclassified.

## The question guide

Twenty minutes, by someone who did not work on the deal, because people are kinder to the person who did.

1. What was going on that made you start looking?
2. What else did you consider, and what did you do before?
3. Tell me about the moment you decided. What tipped it?
4. What nearly made you choose the other way?
5. What did you hear from us that turned out not to be so?
6. If one thing had been different, would you have chosen differently?

Ask about price only if they raise it. If they do, ask what they compared it with. Never offer the recorded reason; see whether they reach it alone.

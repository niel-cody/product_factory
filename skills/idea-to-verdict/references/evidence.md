# Gathering evidence

How idea-to-verdict finds evidence for and against one idea, and how each item is written down. The council argues from this table, so its quality sets the ceiling on the verdict.

## Where to look, in this order

Start inside the workspace, where evidence is cheaper and more specific, and widen only for the gaps.

| Order | Where | What to look for |
|---|---|---|
| 1 | The idea's research brief if it has one, its `sources`, and any evidence already on it | Use what is already cited as it stands. Do not research it again; only fill gaps |
| 2 | `signals/` | Notes, transcripts, tickets, reviews and CSVs that mention the problem. Search the problem's words and the matching terms in `context/glossary.md` |
| 3 | `record/metrics/` | The size of the problem and the baseline for the success metric. Recompute any number you use from the file |
| 4 | `decisions/` and `record/track-record.md` | Has this been decided before? A reversed decision on the same problem is strong evidence either way |
| 5 | `ideas/` | Evidence gathered on related ideas found in de-duplication |
| 6 | `context/` | `strategy.md` for fit and the "will not do" list; `personas/` for who has the problem and how well that is known; `segments.md` for how many cells it touches; the vertical starter's `risks.md`, if one exists, for hard floors |
| 7 | Outside the workspace | Only through research-brief, or web tools the person's agent already has. Cite by URL. If neither is available, say so in the gaps line |

## An evidence item

One row per item in the verdict record's `## Evidence` table:

| # | Item | Source | For or against | Weight |
|---|---|---|---|---|
| 1 | Five of six guides interviewed double-booked or sold a closed departure in the last six months, 12 incidents in all | signals/2026-11-18-guide-interviews.md | for | 3 |
| 2 | One guide's real availability sits in a ski school roster app with no export, so a calendar sync would not reach it | signals/2026-11-18-guide-interviews.md | against | 1 |

- **Item**: one line, saying what the source shows, not what you conclude from it. Words in quote marks are the source's own, copied exactly.
- **Source**: a workspace path that exists, or a URL. A line with no source is not evidence: label it `[A]` in the body and keep it out of the table.
- **For or against**: against the idea, not against the problem. "The problem is real but this fix would not reach it" is against. Once the council backs an option, set every direction against that option before the table is weighed, and leave it there ([verdict-rules.md](verdict-rules.md)).
- **Weight**: from the scale below, with the rung it meets named in a few words, so anyone can check it. The rung is read from the figure's form alone, so two rows resting on the same kind of figure meet the same rung, and a projected row (what the test would show) takes the rung its figure would have. A rework that moves one row re-reads every row of that form, projected rows included. A figure that measures something near the point rather than the point itself (messages sent, for notifications that reached people) keeps its rung and says so in the item; its reach is argued in the row, never by moving it down the scale.

The rows above come from the Waypoint example and show the format only. Use what your own sources say.

## Weight

| Weight | When |
|---|---|
| 1 | One anecdote, or second-hand ("sales says customers want it") |
| 2 | A few mentions from one kind of source |
| 3 | Repeated across one kind of source, or one measured number |
| 4 | Independent kinds of source agree, or a measured number with a baseline (a measured before value; a period with nothing measured is no baseline) |
| 5 | Measured behaviour confirmed across sources, or a hard floor (a law, a safety rule, a contract term) |

A line of the team's own strategy, or an answer the owner gave, is not on this scale: it says what the team wants, not what is true of users or the world. It is not weighed in the table: it enters as a criterion, or, where it is a "will not do" line, it rules out the option it names before the table is weighed.

## Balance

- **Look for the case against on purpose.** Ask: who would not want this? What would it break? Has it been tried before? What does it cost, and who pays? The council's value is the clash, and a one-sided table gives it nothing to argue about.
- **If nothing against turns up**, write "None found" and list every place you looked. Then search once more with the opposite question ("why would a guide not use this?") before you accept it.
- **Primary over second-hand.** A support ticket beats a summary of support tickets; a metric file beats a slide that quotes it.
- **One source counts once.** Two notes of the same conversation are one source. Five tickets from one customer are one voice. A voice weighed in one row adds nothing to another: a row is weighed on what it adds, never on voices another row already counts.
- **Strip anything identifying** from quotes: names, company names, places small enough to point at a person.

## Gaps

Close the table with a line headed **Gaps**: what evidence would matter but does not exist yet, and where it could come from. This line feeds "what would change the verdict" and is often the most useful part of a Not yet.

## Never

- Invent a source, a path or a quote. If you cannot point at it, it is an assumption, and it is labelled `[A]`.
- Round a number to sound stronger. Write the number the source gives and say where it came from.
- Drop an item because it weakens the case. An item against that you leave out is a finding the council never sees.

# The five lenses

Each lens is a perspective with its own idea of what counts as good evidence. They are built to disagree, because a brief where every view agrees has usually asked one view five times.

## The default five

| Lens | Asks | Trusts most | Looks first in |
|---|---|---|---|
| **User** | What do the people who have this problem actually do today, and what does it cost them? | Their own words and behaviour | `signals/`, `context/personas/`, forums and reviews in public |
| **Evidence** | What does rigorous data say, and where does it contradict popular belief? | Measured data, official statistics, peer-reviewed work | `record/metrics/`, official sources, research papers |
| **Sceptic** | What is the strongest case that this does not matter or will not work? | Failures, counter-data, rules that block it | Post-mortems, complaints about similar products, regulators |
| **Money** | Who pays, how much, what it costs to serve, and who gains from the current way? | Prices, revenues, costs, willingness to pay | Pricing pages, public filings, `record/metrics/` |
| **Precedent** | Who has tried this before, in this industry or another, and what happened? | Dated cases with known outcomes | Case studies, product histories, archived announcements |

## Swapping a lens

Keep five, and keep them able to disagree. Swap a lens when it would add little to the question:

- The idea touches personal data, money (deposits, payouts, refunds) or safety, or the vertical starter's `risks.md`, if one exists, flags one of these: swap **Precedent** or **Money** for a **Rules** lens (what the law, standards and regulators require, with public sources).
- The question is about one internal workflow with no market: swap **Money** for a **Persona** lens that answers in character from a named persona on the panel, using only that persona's labelled lines. Say if it is a proto-persona.
- Name every swap and its reason in the outline and in the brief.

## The prompt for each lens

Give each lens sub-agent this, filled in. Change nothing else, so the five returns line up.

```text
You are the <LENS> lens on this research question: <QUESTION>.
Context: <one-line frame of the idea and the reader's decision>.
Workspace sources to read first: <paths>.
Your lens asks: <the "Asks" line from the table>. You trust most: <the "Trusts most" line>.
Search the workspace first, then the web if you can browse. Prefer sources from the last
three years and say the date of each.
Rules: cite a real source for every point (a workspace path or a URL you opened). Never
invent a study, a figure or a link. If you find nothing for a point, say so.
Stop after fifteen tool calls.

Return exactly:
1. Position: two sentences.
2. Evidence: three to five points, each with the figure or fact, the source, and its date.
3. The one thing only this lens would notice.
4. What you looked for and could not find.
5. Whether you searched the web: yes or no.
Under 400 words.
```

## The citation check prompt

Give each checking sub-agent one batch of claim clusters (claims resting on one point in one source):

```text
Check these claims against their primary sources. Do not trust a summary of a source:
find the original. For each claim, confirm or correct the figure, the date, who published
it and what they actually found, including any limits they state. For anything contested,
find the strongest credible counter-source.
Claims: <list, each with its cited source>.
Return, per claim: STATUS (confirmed | corrected | unverified | false), the corrected
one-line citation, and two to four lines of specifics with the primary source.
Under 300 words.
```

## Reliability order

Rank findings by the quality of their evidence, not by how sure the lens sounded:

1. Measured data from the workspace, or a peer-reviewed study that tests cause and effect.
2. Official statistics, public filings, regulator publications.
3. Repeated primary signal: several independent users saying or doing the same thing.
4. A single survey or report, especially one paid for by an interested party.
5. An analogy or a historical parallel.
6. A preprint, a single post, or a claim found only in generated text.

A party's description of its own product or prices, such as a competitor's pages, is level 4. Use this scale everywhere in the brief, findings and source notes alike, and never mix in another ladder.

A finding resting on level 5 or 6 alone is marked contested in the brief, and the claim safety guide puts it under "caveat" or "avoid".

## Cost

A full run starts about ten sub-agents: five lenses and four to six checkers. Do not fan out wider. On a client without sub-agents the same passes run in sequence, which is slower and still complete.

# Brief format

The markdown file is the brief of record: the chief reads its frontmatter and the grader checks its labels. The HTML page, when asked for, is the same content rendered for reading, never a different version.

## The file

`research/RES-<n>-<slug>.md`. A second brief on the same question gets a new number and links the earlier one, so two runs never mix.

```markdown
---
id: RES-002
type: research
title: Why guides double-book and what stops it
status: draft
station: research
owner: <the idea's owner>
links: [IDEA-002]
sources: [signals/2026-11-18-guide-interviews.md, signals/2026-11-30-booking-funnel.csv, https://example.org/report]
evidence: 0.71
updated: 2026-12-20
graded: none
light: green
---

# Why guides double-book and what stops it

> Checked: 14 claim clusters from 9 files. 11 confirmed, 2 corrected, 1 unverified, 0 false.
> Web sources searched: yes. The five lenses were written by one agent; where they agree,
> treat it as a strong hypothesis, not independent proof. Where one agent wrote them in
> sequence, their disagreements are weaker evidence too.

## Question
<The research question, the reader, the decision it feeds, and earlier briefs it extends.>

## The answer in brief
<Three to five sentences. The settled fact first, then the contested reading.>

## Findings
### 1. <Finding as a plain sentence>
Reliability: <1 to 6 from the lens file, the only scale for findings; the idea's own strength appears once, in the baseline, named in words> · Confidence: <low | medium | high>
<Two to four labelled sentences. A sentence resting on several sources carries a label for each, so more sources never need more sentences.>
Supported by: <lenses> · Challenged by: <lenses>

<Up to five findings, most reliable first.>

## Where the lenses disagree
<Each clash: the two claims, which has the stronger evidence, and the question that would settle it.>

## What every lens agrees on
<The finding that holds from every angle.>

## The blind spot
<What no lens covered, framed as the sixth perspective that could change the conclusions. Checked against every return: a point any lens touched is not blind.>

## Gaps and how to close them
| Gap | Why it matters | How to close it | Who or what |
|---|---|---|---|

## Options (optional)
<When the evidence points at more than one way to act: each option, what it would
fix, what it costs, and the labelled evidence for it. No pick: that is the council's.>

## Planned study (optional)
<A pilot or study proposed but not run: what, with whom, when, and what result would
count. Say plainly that no result exists yet.>

## What this means for the idea
<Supports, mixed or weakens the hypothesis. Then the four parts of the contract:
baseline, trade-off, confidence and check date. Implications only: the verdict belongs to the council.>

## Claim safety guide
- **Safe to say:** <claims with confirmed, reliable evidence; never one contested, or resting on level 5 or 6 alone. A cause somebody gives for what they do is "they say", not a cause>
- **Say with a caveat:** <claims with thin or contested evidence, and the caveat>
- **Do not say:** <claims that failed the check or rest on generated text>

## Sources
| Claim cluster | Source | Date | Lens | Status | Note |
|---|---|---|---|---|---|
```

Leave out an optional section when it has nothing to hold; never fill it for show.

## Check statuses

| Status | Meaning | What the brief does |
|---|---|---|
| `confirmed` | The primary source says what the brief says | Keep |
| `corrected` | The source exists but a figure, date or wording differed | Fix the brief, note the correction in the source row |
| `unverified` | The primary source could not be reached | Keep only if marked unverified where it appears; never under "safe to say" |
| `false` | The source does not exist or says something else | Cut the claim and every sentence resting on it |

A claim cluster is the set of claims that rest on one point in one source. The tally counts clusters, not files: one file can give several rows, such as the interview notes confirmed for one claim and corrected for another. The tally at the top counts the four statuses across clusters, and it must match the source table.

A workspace file that summarises a source you cannot open is `unverified`, not primary. Waypoint's competitor notes (`signals/2026-11-20-competitor-pricing.md`) describe pages the agent cannot reach, so every claim drawn from them carries "(unverified)" where it appears.

## Labels

Every claim carries `[E: path or URL]`, `[I]` with its reasoning, or `[A]`, as in the [frontmatter standard](../../../standards/artifact-frontmatter.md). `evidence` is the share of `[E]` labels among all labels, to two places. A finding built from several sources carries one `[E]` per source it rests on. A line that reports what a lens found names the lens in words and is labelled from the source that lens cites; `lenses.md` is traced, never cited as `[E]`, because a lens's return is generated, not evidence.

## Linking the idea

Add `RES-<n>` to the idea's `links`. Under the idea's `## Evidence` heading, add one line with a relative markdown link to the brief (from `ideas/`, the path starts `../research/`), the date and the bottom line: "Research brief RES-002, 20 December 2026: supports the hypothesis, medium confidence." Set the idea's `updated`. Because that edit changes the idea's `updated`, the brief names any point in time by its date, never as "since the idea was last updated".

## The HTML page

When the person wants a page to read or share, write `research/RES-<n>-<slug>.html` from the markdown, after the grade passes:

- One self-contained file: styles inline, no external fonts, scripts or images, so it opens offline and leaks nothing when opened.
- The same sections in the same order, the tally at the top, and the source table with its statuses.
- Light background, one readable serif or system font, headings in sentence case.
- The frontmatter's `id`, `updated` and grade in a small line under the title.

Sharing the page outside the workspace is a Red action, so it is the person's step.

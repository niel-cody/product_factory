# The decision record

The shape of every file the council writes in `decisions/`. Every record uses the same order, so someone who has read one can find their way round any other. Drop a section only when it has nothing to say for this subject, and do not move sections around.

## Frontmatter

```yaml
---
id: DEC-004
type: decision              # verdict when idea-to-verdict calls
title: Calendar sync before payouts
status: in-review           # only the owner sets approved
station: verdict            # verdict at station 3, design-review at station 8, or the station of the subject
owner: Sam Rivera           # the person who decides, never an agent
links: [IDEA-002, RES-002]  # the subject and what it rests on
sources: [signals/2026-11-18-guide-interviews.md]
evidence: 0.58              # [E] labels over all labels in the body
updated: 2026-12-20
graded: none                # the grader sets this
light: green
---
```

Follow `standards/artifact-frontmatter.md` in the factory for every field.

## Sections

### 1. `## Recommendation`

One line with the call and its confidence: approve, approve with changes or reject (Go, Not yet or No for an idea verdict, which has no "with changes": name the changes in the next sentence). Then a line that always appears: "Proto-personas in this council: <names>." or "Proto-personas in this council: none." Then two or three sentences: why, and the sharpest risk if the owner signs as it stands.

### 2. `## The decision`

The decision in one sentence, the options considered, and who decides.

### 3. `## Success criteria`

Numbered, as written before round 1, with the confidence bar. Mark the line "Written before round 1 on <date>."

### 4. `## Who sat`

The roster table from `panel-picking.md`, then **Left out** and **Not in the room**. Each persona appears by id, kind and marks, with a link to its file. No evidence share or validation date is copied in, because the file changes and the copy does not; the workspace check fails a roster that does. Every line that states a fact carries a label.

### 5. `## Findings`

One subsection per member, headed `### <id> <member> (<kind>)`, with "proto-persona" in the heading where it applies. Under it: the round 1 verdict, the option it backs, the reason in the member's own terms, and its claims. What a member said is pointed to as "(council transcript)", with no label, and never counts as evidence. A fact the chair adds beside it carries its own label. Do not collapse a panel into one paragraph: the member-by-member view is what makes the record useful later.

### 6. `## Clashes`

| # | Clash | Side A | Side B | Real or cosmetic | Ended in round | Outcome | Change |
|---|---|---|---|---|---|---|---|
| 1 | Close whole days when a guide is busy, or count seats | PER-002, the outfitter's booking manager: a busy block that shuts a shared departure loses the seats still to sell (council transcript) | PER-009, the anti-persona (proto-persona): a link into an outfitter's seat counts is a step toward running its rota (council transcript) | real | 3 | changed option: read busy and free times only, and let the outfitter's office choose which departures a busy time closes | DEC-004-C1 |

Mark every proto-persona beside its side of a clash, as in the heading of its finding. A label for a side ("all the owners", "every proto-persona") holds for every member it names and for none on the other side. The outcome is one of: resolved (name the rule that decided it), changed option, accepted trade-off (name what is given up) or escalated.

When every member backed the same option, the chair adds a row for the option nobody backed: its strongest case, with sources, marked "raised by the chair" (DEC-002, clash 2). Then say whether the agreement can be trusted or only reflects a panel whose stakes all point one way.

### 7. `## Output contract`

| Part | Value |
|---|---|
| Baseline | The state today, with its source |
| Trade-off | What this choice gives up, named |
| Confidence | Band and number against the bar, and what evidence would move it |
| Check date | `YYYY-MM-DD`, and exactly what will be read then |

### 8. `## Changes required`

| Id | Change | Where (artifact and section) | Needed before | Owner |
|---|---|---|---|---|
| DEC-004-C1 | Read busy and free times only, never seat counts; the outfitter's office chooses which departures a busy time closes | PRD-002, scope and non-scope | next station | Sam Rivera |

Ids are the decision id plus `-C` and a number. Every row fills "Needed before": the next station, launch, or a dated re-run of the verdict, so the owner can see what blocks the line now. The council never makes these changes itself.

### 9. `## Done check`

| Criterion | Met | Evidence |
|---|---|---|
| 1. ... | met, partly met or not met | the finding, clash or source that shows it |

Met takes one of those three values only; a qualifier, such as a changed option, goes in the evidence column. Anything not met is either a reason the recommendation is not approve, or an open question below.

### 10. `## Open questions and escalation`

What the council could not settle, each with who must answer it. Escalated clashes go here with both sides in one line each.

### 11. `## Sign-off`

```
Owner: Sam Rivera
Decision status: proposed      # held once signed; reversed by a person; superseded by the run that writes the later decision
Signed: (blank until the owner signs)
Overrule: (blank, or what the owner decided instead and why)
```

### 12. `## Rounds`

A short account of the debate. The full transcript, every brief and answer word for word, lives in the run folder as `council-transcript.md`; open the section by citing its path and saying how the members ran (sub-agents, headless calls with no tools, or passes one after another). If they ran one after another in one context, write "This council was not independent" and why. Under `### Round 1`, one line per member: its verdict, the option it backs and the core of its reason. Under `### Round 2` and `### Round 3`, one line per member that took part: held, shifted or conceded, and why. Each line ends "(council transcript)".

## The track-record row

| Date | Skill | Artifact | Call | Confidence | Check date | Outcome | Note |
|---|---|---|---|---|---|---|---|
| 2026-12-20 | convene-council | DEC-004 | Approve with changes: calendar sync before payouts | 0.6 | 2027-03-01 | open | |

When idea-to-verdict called the council, the skill column says idea-to-verdict and the row is written once, by it.

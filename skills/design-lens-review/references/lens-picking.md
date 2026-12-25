# Picking the lenses

How the review chooses which lenses sit on a surface, the brief each receives, and how findings are rated. The lens files are in [councils/lenses/](../../../councils/lenses/); a workspace `councils/lenses/` file overrides the factory file of the same name.

## The eight lenses

| Lens | File | Judges |
|---|---|---|
| Usability heuristics | [usability-heuristics.md](../../../councils/lenses/usability-heuristics.md) | Can a person see where they are, act, recover and finish |
| Cognitive load and attention | [cognitive-load-and-attention.md](../../../councils/lenses/cognitive-load-and-attention.md) | What the screen asks a person to hold, decide and notice at once |
| Accessibility and inclusion | [accessibility-and-inclusion.md](../../../councils/lenses/accessibility-and-inclusion.md) | Keyboard, screen reader, zoom, contrast, colour, time limits |
| Information design | [information-design.md](../../../councils/lenses/information-design.md) | Order, grouping, hierarchy and honest figures |
| Content and plain language | [content-and-plain-language.md](../../../councils/lenses/content-and-plain-language.md) | The words, in the person's own vocabulary |
| Interaction and feedback | [interaction-and-feedback.md](../../../councils/lenses/interaction-and-feedback.md) | Every action answered; the states between |
| Research rigour | [research-rigour.md](../../../councils/lenses/research-rigour.md) | Whether confidence matches the evidence |
| Systems and consistency | [systems-and-consistency.md](../../../councils/lenses/systems-and-consistency.md) | The same thing the same everywhere |

## Rules

- **Three to five, never all eight.** Fewer than three rarely shows a clash; more than five repeat each other.
- **Under pressure, one of the first three.** Read the day in the life of the personas the PRD names. If anyone uses the surface while rushed, interrupted or on the move, seat at least one of usability heuristics, cognitive load and attention, or accessibility and inclusion.
- **Accessibility on any flow the public or staff must use.** Leave it out only for a surface nobody is required to use, and say so.
- **Research rigour where the team is sure and the evidence is thin:** the PRD rates a bet high with little evidence, the design leans on proto-personas, or a stage in the PRD's Why has no evidence yet.
- **Seat by what the surface holds:**

| The surface has | Seat |
|---|---|
| Figures, schedules, lists to compare, status at a glance | Information design |
| Words the PRD sets, refusal messages, many drafted words | Content and plain language |
| Background changes, waiting states, actions that take time | Interaction and feedback |
| Earlier designs, a style guide or a live product to match | Systems and consistency. Leave it out of a first design with nothing to be consistent with |

- **Mark the roster.** A lens file missing one of the five headings sits with "brief incomplete". A lens the surface needs with no file is listed as not in the room, and fewer than three lens files caps confidence at medium.

## The Waypoint example

For DES-001, calendar sync for solo guides: usability heuristics (a guide decides clashes late in the evening, on a phone), accessibility and inclusion (every guide who syncs must use these screens), interaction and feedback (a background read closes departures with nobody watching) and content and plain language (many words are drafted, and one paragraph promises what is kept). Left out: cognitive load and attention, as usability covers the guide under pressure; information design, as there are no figures to compare; research rigour, as PRD-002 rates its bet at 0.4 and plans a test with five guides; systems and consistency, as there is no earlier design to match.

## The lens brief

Give each lens this and nothing more.

```
You review a design as the <lens> lens. Judge only by the principle in your file below.

Subject: <DES id and title>, version <updated date>, mode <prototype | built | screenshots>
Screens: <each file or image path, with its state name and the rule it shows>
The PRD sections these screens show, word for word: <quoted, with section names>
Comparison: <patterns for the same job, with their source> | none
Success criteria: <the list from step 2>

Your file:
<the lens file, in full>

Answer in this shape:
Verdict: pass | pass with changes | fail
Screens judged: <paths>
Why, in your own terms: <two to four lines>
Findings: one per line: severity, screen, what is on it (quote its words), why it matters by your principle
Change that would move your verdict: <one line per finding that needs one>
What would change your mind: <one line>
```

In built mode, give the screenshots or the build's address and the date captured, not the PRD's promise of what should be there.

## Severity

| Severity | When |
|---|---|
| Blocker | A person cannot finish the flow; a hard floor fails (an accessibility level the law requires, safety, someone losing money); a screen contradicts a PRD rule; a planned state is missing |
| Major | The flow finishes, but with avoidable error, confusion or lost time, or the finding moves a lens from fail to pass |
| Minor | Polish that changes no outcome |

## The comparison

Patterns for the same job from the workspace's competitor signals or research, or screenshots the person supplies. For each: what it does, how our design compares, judged by the lenses' principles. Cite the signal or the image. With nothing to compare, write "Skipped: no competitor signal or screenshot for this job in the workspace" rather than describing a product from memory.

## Re-review

When a blocker comes back changed, brief only the lenses that raised it, with the changed screens, the earlier finding and the change log line. Add the result to the blockers table with its date. Never reuse the earlier answer as the new one.

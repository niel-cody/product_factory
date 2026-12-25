# Idea format

An idea is a decision input, not a spec. Anyone should understand it in under a minute and know whether it matters to them.

## The file

`ideas/IDEA-<n>-<slug>.md`, numbered by the ideas adapter (the highest existing number plus one, never reused).

```markdown
---
id: IDEA-002
type: idea
title: Calendar sync to stop guides double-booking trips
status: draft
station: signal
owner: <the workspace owner from .factory/config.yaml>
links: [IDEA-001]
sources: [signals/2026-11-18-guide-interviews.md, signals/2026-11-26-app-store-reviews.md]
evidence: 0.67
updated: 2026-12-20
graded: none
light: green
---

# Calendar sync to stop guides double-booking trips

## Problem
<The gap or failure as the user would describe it, and its cost in money, time,
safety or trust. Every claim labelled, with the strongest quote.>

## Who it affects
<Persona and segment from the panel. Note proto-personas as such. Cite the signal
the persona line rests on, not the persona file, which is a draft summary.>

## Hypothesis
<What we believe might solve it, at the level of a capability. No screens, no
technical design. Labelled [A] unless the signal itself suggests it.>

## Success metric
<One to three measures of changed behaviour or results, each with a baseline and its
source, or "baseline unknown: measure from <where>".>

## Evidence
| Date | Source | Quote or figure | Idea strength after |
|---|---|---|---|

## Related ideas
<Closest ideas and why this one is distinct.>

## Open questions
<What the signal does not answer.>

## The call
<Baseline, trade-off, confidence (with what would change it) and check date, as in
the skill's output contract.>

## Change log
- 2026-12-04, RUN-2026-12-04-1: rework after the grade of RUN-2026-12-03-1.
```

Change log lines are metadata about the file, not claims, so they carry no label and do not count towards `evidence`.

Leave out acceptance criteria, screens, flows and technical design. They belong to the PRD, the prototype and the stories, and an idea that carries them has already picked a solution.

## Title rules

1. **65 characters at most; aim for 40 to 55.** Count them, do not estimate. Long titles get cut off in lists, and the part that goes is the outcome.
2. **Sentence case.** Only the opening word and names take a capital letter.
3. **Capability first, then the outcome:** `Calendar sync to stop guides double-booking trips`. A verb lead works for operational work: `Show trip capacity on the guide's home screen`.
4. **State a change, not a topic.** "Payout process" is a topic. Every title needs a capability or verb, and an outcome where the evidence supports one.
5. **No vague verbs.** Improve, enhance, fix, support and better hide what changes. Name the capability instead.
6. **No prefixes, tags, emoji, codenames or trailing punctuation.** Source and type belong in fields, not the title.
7. **No user-story syntax.** "As a guide I want" belongs in stories.
8. **Never invent the outcome.** If the signal gives none, use the capability alone and say so in open questions.

When a title runs long, cut filler first ("ability to", "a way to"), then context the reader already has, then the outcome. The capability goes last. If dropping the outcome leaves a bare noun, rephrase instead.

## The strength ladder

| Strength | What it takes | Confidence |
|---|---|---|
| 1. One voice | One person, said once | low |
| 2. Repeated | One person more than once, or two people in one source | low |
| 3. Several | Three or more independent people or sources | medium |
| 4. Pattern | Independent sources of different kinds agree, such as interviews, tickets and data | high |
| 5. Blocker | Evidence that it stops a purchase, makes people leave, or breaks a safety or legal rule | high |

Record counter-evidence beside the strength, not inside it: "strength 4; against it, one of the six guides interviewed has had no clash yet [E: signals/2026-11-18-guide-interviews.md]". The rung says how much signal agrees. What cuts the other way is a separate line the reader weighs.

One loud voice is strength 1, however loud. Intake sets the evidence bar for every later station, so an inflated strength here distorts every decision after it.

## Attaching to an existing idea

```markdown
## Evidence
| Date | Source | Quote or figure | Idea strength after |
|---|---|---|---|
| 2026-11-24 | signals/2026-11-24-support-thread-export.md | "I'm starting to think the calendars on here aren't real." (ticket 48240) [E: signals/2026-11-24-support-thread-export.md] | 4 |
```

Add the path to `sources`, recompute `evidence`, and set `updated`. Raise the idea's strength only when the ladder says the new signal moves it. If the idea is `approved`, show this exact change and wait, because it is an Amber action. If it is graded pass and you want to groom more than the evidence (title, wording, metric), write the proposed change in the run record instead; it lands at the next rework, so the grade stands.

## Worked example (illustration)

Signal: ticket 48211 in the support export. A couple paid a £76 deposit for a climbing course the app showed as having four places left. The guide's office had already sold those places by phone, so the course was "full" and the couple took a refund.

- **Problem:** guides keep availability outside Waypoint and copy it across by hand, so the calendar on Waypoint goes stale, trips get double-booked, and a traveller is cancelled after paying. [E: signals/2026-11-24-support-thread-export.md] Six of the 15 exported tickets are double-bookings. [E: signals/2026-11-24-support-thread-export.md]
- **Who:** guides and outfitters who also sell by phone or on other sites. [I] The office sold the places by phone, so this guide takes bookings in at least two places.
- **Request beneath the problem:** the couple asked how the course could be full. The problem one level down is the availability that drifted out of date before they booked.
- **De-duplication:** IDEA-002 (calendar sync) already covers this problem, so the ticket attaches there rather than becoming a new idea. IDEA-001 (group bookings) is a different problem. With the export added, interviews, reviews and tickets all point the same way: strength 4.

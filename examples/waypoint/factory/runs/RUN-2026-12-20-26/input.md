---
id: RUN-2026-12-20-26
type: run
title: Behavioural read of IDEA-001 after its Not yet
status: draft
station: signal
owner: Sam Rivera
links: [IDEA-001, DEC-001]
sources: [ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/new-guide.md, context/personas/outfitter-booking-manager.md]
updated: 2026-12-20
graded: fail
light: red
---

# Behavioural read of IDEA-001 after its Not yet

## Asked
"IDEA-001 got Not yet. Before we drop it, give me the behavioural read: is there a cheaper way to get organisers booking groups on Waypoint?", asked of the factory on 20 December 2026 for Sam Rivera, the owner of IDEA-001 and DEC-001.

## Station
None on the line: `behavioural-read` is a job skill run alone (`station: "any"`). The subject, IDEA-001, sits at station signal with its verdict DEC-001 (Not yet, 0.35, proposed, unsigned), so this run and its review carry `station: signal`, the subject's station.

## Skill
`skills/behavioural-read/SKILL.md`, with `references/method.md`, `references/experiment.md`, `references/teach.md`, the member file `councils/behavioural-read.md` (no workspace override in `councils/`), and leadership-review's `references/review-format.md`. `teach: false` in `.factory/config.yaml`, so no teach notes.

## Inputs passed
- Subject: `ideas/IDEA-001-private-group-departures.md` and its verdict `decisions/DEC-001-private-group-departures-verdict.md`.
- Sources: the five signals IDEA-001 cites, `record/metrics/marketplace-monthly.csv`, `context/strategy.md`, `context/glossary.md`, `context/personas/README.md` and four persona files.
- Decisions read, reversed or superseded first: DEC-010 (superseded; calendar sync, nothing on groups), then DEC-001 to DEC-020. Only DEC-001 is about groups.

## Gate
- Action class of the write: write-workspace-draft (Green). The review goes beside its subject in `ideas/`, as the SKILL.md map says ("in the subject's folder"), so it touches no folder another doer is working in.
- Anything that would change IDEA-001 or DEC-001 is amend-approved-artifact territory and is listed for Sam Rivera in `outputs.md`, never applied.
- Running the test on real travellers or guides is publish-or-send (Red): the read designs it, a person runs it.
- Autonomy level: 1.

## Step 1: the behaviour (working)
- Behaviour to change: organisers (families, teams, clubs) secure the whole group on one Waypoint departure, in one go, instead of booking seat by seat, asking support, or taking the group off Waypoint.
- People: organisers (PER-005, PER-006 proto), and the guides who must offer the group a departure big enough (PER-003, PER-002).
- Conventional answer: build private departures, one checkout for the whole group within a guide-set limit, as IDEA-001's hypothesis and Trailhaus have it.
- Earlier attempts: no Waypoint product attempt. Workarounds in the signals: guides' one-off private listings (48412, review 14), support passing requests to guides by message (48302), support turning requests away (48467). DEC-001 chose research now, no PRD, no build before calendar sync.

## Step 3: the plan, shown before the passes
The skill says to show the plan with the outline and wait. This run is a test with no person in the loop at this step, so the plan is written here and the run carries on; Sam Rivera sees it in the review's Convened and Left out sections.

Passes:
1. Conventional pass: one sub-agent, the conventional brief from method.md, the subject, the behaviour and the evidence in its sources' words.
2. Behavioural pass: one sub-agent, the same subject, behaviour and evidence, the member file in full, and the six-step instruction.
3. Persona pass: one sub-agent per persona, after the behavioural pass, given only the shortlist and its own file:
   - PER-005 The parent booking for the family (0.82)
   - PER-006 The corporate team organiser, proto-persona (0.40), marked beside every line
   - PER-003 The new guide in a first season (0.77)
   - PER-002 The outfitter's booking manager (0.81)

Left out:
- PER-001 the solo guide: not interested in groups; its group stance rests on the same interviews as PER-008.
- PER-004 the traveller who plans around the trip: books for self or partner.
- PER-007 the outfitter owner: rests on the same two interviews as PER-002, counted as one voice.
- PER-008 the lead guide who makes the safety call: its behaviour should not change; it holds a floor, checked against every option in Clashes from DEC-001's record.
- PER-009 the anti-persona: leave in only if an option on the shortlist adds splits, invoices or the whole fare up front.
- PER-010 to PER-014 test cards: they test a build, not a decision.

Outline of the review: Convened; Left out and why; Verdict table (conventional first), reframing and felt problem; Clashes; Ranked changes (test, multipliers, subject changes), What not to do; The smallest honest test; Summary; Confidence; Next step.

## Step 4: how the passes ran
Sub-agents were not available to this run, so each pass ran as a headless model call with no tools (the skill's second route), given only its brief on standard input. Conventional and behavioural side by side; the four persona passes after the behavioural pass returned, each with the shortlist and its own persona file. Every brief and answer is in `read-returns.md` in this folder.

---
id: RUN-2026-12-08-1
type: run
title: Verdict on IDEA-001, private group departures
status: draft
station: verdict
owner: Sam Rivera
links: [IDEA-001, DEC-001, CTX-002]
sources: [ideas/IDEA-001-private-group-departures.md, ideas/IDEA-002-guide-calendar-sync.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, signals/2026-11-30-booking-funnel.csv, record/metrics/marketplace-monthly.csv, record/track-record.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/README.md]
updated: 2026-12-08
graded: none
light: green
---

# Verdict on IDEA-001, private group departures

This is a simulated session. Waypoint, Sam Rivera and every signal are invented for the worked example. An agent ran the skill and played Sam Rivera answering, in character, from what the workspace says Sam knows and wants.

## Asked

"Take IDEA-001, private group departures, to a verdict." Sam Rivera, 8 December 2026.

## Station

verdict (stage discover), skill idea-to-verdict, which calls convene-council for step 6. Action class write-workspace-draft (Green): a draft verdict record, a link and a verdict section on a draft idea, a track record row and this run record, all through the files adapter. IDEA-001 is a draft graded pass, not approved by a person, so linking it is Green. Nothing was sent outside the workspace (publish-or-send, Red).

## Inputs passed

- The idea: `ideas/IDEA-001-private-group-departures.md`, graded pass in RUN-2026-12-04-1.
- Research brief: none. `research/` is empty.
- Every other idea: `ideas/IDEA-002-guide-calendar-sync.md`.
- Signals: all five signal files and the booking funnel CSV.
- Metrics: `record/metrics/marketplace-monthly.csv`. `record/metrics/listing-funnel.csv` was skimmed and has nothing on groups.
- Decisions: `decisions/` was empty, so this is DEC-001. `record/track-record.md` holds no earlier call on groups beyond the intake row for IDEA-001.
- Context: `context/strategy.md`, `context/glossary.md`, `context/segments.md`, `context/personas/README.md` and the persona files, read only.
- Council members: `councils/chair.md` in the factory. The factory's `councils/lenses/` and `councils/seats/` folders are empty and there is no `behavioural-read.md`; the workspace has no `councils/` folder.
- Vertical starter: `.factory/config.yaml` names `marketplaces`, but `verticals/` is empty in this install, so there is no `risks.md`. Hard floors come from the strategy's constraints and "will not do" list.
- Web: not searched. Waypoint and its competitors are invented.
- done_when: as in `factory/line.yaml` for station verdict.

## Gate

- Action class of the writes: write-workspace-draft, Green.
- Autonomy level: 1. Every question the skill puts to the owner was put to Sam Rivera.

## Step 1. Find the idea and check it is ready

IDEA-001, status draft, not superseded or retired. No decision linked to it, so no earlier verdict to supersede. Read with its sources.

## Step 2. Groom

The idea already meets station 1's bar: problem, hypothesis, a success metric with a baseline (41 of 175 group requests converted), nine sources, a title of 51 characters in sentence case, and every claim labelled. One gap against the current frontmatter standard, which says a run's `input.md` is not evidence:

| Where in IDEA-001 | Before | Proposed after |
|---|---|---|
| Open questions, the invoice line | "An invoice for teams rests only on Sam Rivera's answer in the persona interview. [E: factory/runs/RUN-2026-12-02-1/input.md]" | Quote Sam Rivera's answer with its date and label it as a person's answer, or relabel it `[A]` |
| Change log, 2026-12-04 line | ends "[E: factory/runs/RUN-2026-12-04-1/input.md]" | Drop the label: change log lines are not claims |

Sam Rivera answered: "Leave the graded text alone for this run. Write the two citations down and I'll fix them when the idea is next reworked." Not applied. The change waits in DEC-001's open questions.

Changes made to the idea in this run, at step 9 only: `DEC-001` added to `links`, and a `## Verdict` section appended at the end. Nothing above it was touched, and `updated` was left at 2026-12-04 because the graded body did not change.

## Step 3. De-duplicate

| Idea | Status | Problem, who, outcome | Call |
|---|---|---|---|
| IDEA-002 Calendar sync | draft, station signal, graded pass | Guides' stale copies cause double-bookings; guides and travellers; fewer double-bookings | overlap, already linked both ways |
| Trip rules shown before booking | not an idea; a row in RUN-2026-12-04-1's triage table | Travellers not shown what can stop a trip | overlap, nothing to link |

No duplicate. No match at station 4 or later.

## Step 4. Gather evidence

The table is in DEC-001 under `## Evidence`: 17 items, nine against the idea or against a version of it, each with its source, direction and weight. Every figure was recomputed from its file with a script:

- Group requests: 175 requests, 41 converted, 23.4%; 54 in the first four weeks, 68 in the last four; weekly medians 6 to 12, above six in 11 of 12 weeks; requests times median size summed to 1,579 seats.
- Booking funnel: 24,975 bookings, 656 double-bookings, 2.63%; first four weeks 203 of 8,408 (2.41%), last four 230 of 8,337 (2.76%), z about 1.40.
- Group requests rise: 54 against 68, z about 1.27 on a count test, so neither rise is yet clear of chance.
- Monthly metrics: seats per booking 1.70 in November (15,402 over 9,060); seats September to November 46,223; 1,579 over 46,223 is 3.4%.
- 175 over 24,975 is 0.70%.

Found while looking for the case against: the glossary defines a booking as one or more seats in a single checkout, and bookings average 1.7 seats, yet two travellers report booking seats one at a time. That may mean part of the problem is capacity or clarity, not a missing checkout. It became item 14 and change DEC-001-C5.

The skill offers research-brief first when there is no brief. Sam Rivera answered: "No. The strategy gives group bookings research only this half. I want to know now whether this is worth that slot or should wait, so carry on without research and keep the confidence honest." Confidence capped at low.

## Step 5. Show the plan

Shown: the decision sentence and its four options (A Go, B Not yet with research now, C Not yet and wait, D No), the five success criteria and the medium bar, the low cap, and the outline of DEC-001 in the decision record's order with the three verdict sections after Findings.

Sam Rivera answered: "Go on. Make sure the answer tells me whether this is worth the research slot, not just Not yet." Criterion 5 already asked for that, so nothing changed.

## Step 6. Convene the council (convene-council)

1. Decision named, with options and owner. No earlier decision on groups.
2. Success criteria and bar written into the DEC-001 draft before round 1.
3. Roster: seven members, two of them proto-personas (PER-006, PER-009). Left out: PER-001, PER-004, the test cards. Not in the room: chief executive, finance and product seats, legal and risk, engineering, support, the behavioural read, design lenses and a club organiser. Shown with the record's outline. Sam Rivera answered: "Go on with that panel. Leaving the solo guide out is fine, as long as the record says what it costs."
4. One brief each from the panel-picking template: the shared decision, options, subject and 17 evidence lines with sources, plus the member's own file in full. One line added to the answer shape, "Option you back", because pass or fail alone does not say which of four options a member wants.
5. Round 1: each member ran as a separate model pass with no tools and only its brief, all seven in parallel. Answers were written to file before any clash was named.
6. Clashes named: two real (split across guides or cap at one guide; whom the research is for), one cosmetic (before or after calendar sync), and one raised by the chair (B against C, since no member backed C).
7. Round 2 to the six members in clash 1 and the three in clash 2, positions without names. Clash 2 settled. Clash 1 still split: PER-009 and PER-003 held. Round 3: the changed option (linked departures under one organiser payment, Waypoint never assigning a guide) went to PER-009, PER-003 and PER-008 only. All three shifted; PER-008 named two safety questions still open. Stopped after round 3.
8. Resolved: clash 1 and 2 by changed option, clash 4 as an accepted trade-off on the cheaper option to undo. Nothing escalated.
9. Record written: `decisions/DEC-001-private-group-departures-verdict.md`. Confidence would cap at medium for a council with no lenses or seats; the lower cap of low applies.

The word-for-word transcript is in `factory/runs/RUN-2026-12-08-1/council-transcript.md`.

## Step 7. Score and call

Desirability 3, feasibility 3, viability 2, strategic fit 2. Confidence low, 0.35, against a bar of 0.5. Two scores at 2 and confidence below the bar rule out Go. The problem is real in four kinds of source, the idea is not on the "will not do" list, and a changed option keeps the hard floors, so it is not No. Verdict: Not yet, with a test that names its sources, thresholds and date.

## Step 8. Loop

Pass 1: checked whether any gap behind the Not yet can be closed from the workspace now. Who the 175 requesters were: the CSV has no requester column, and the support export tags only three group tickets. Where the 134 went: no file records it. Guide willingness to list a capped departure: only the six interviews, already used. Why travellers say they book one seat at a time: no file explains it. RES-001 holds nothing on groups. Nothing changed the table, the scores or the verdict. Every remaining gap needs new tagging or interviews, so it became the Not yet's test instead, and the loop stopped after one pass.

## Step 9. Record and link

- DEC-001 written with the output contract, `## What would change the verdict` after it, `type: verdict`, `status: in-review`, owner Sam Rivera. Evidence share counted with a script: 75 evidence, 34 inference, 7 assumption, 0.65.
- IDEA-001: `DEC-001` added to `links`; `## Verdict` appended.
- Track record row added to `record/track-record.md`, outcome open.
- Note to whoever raised the idea: none drafted. IDEA-001 came from the signal sweep in RUN-2026-12-03-1, not from a person.

## Step 10. Hand over

Not graded here. DEC-001 goes to `verify-before-send` as a separate grader; this run writes no `grader.md` and leaves `graded: none`. The owner's question is open: approve, change or overrule DEC-001. Nothing moves IDEA-001 until Sam Rivera signs.

---
id: RUN-2026-12-02-1
type: run
title: Build the persona panel with build-personas
status: draft
station: context
owner: Sam Rivera
links: [CTX-001, CTX-002]
sources: [signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/listing-funnel.csv, record/metrics/marketplace-monthly.csv]
updated: 2026-12-02
graded: none
light: green
---

# Build the persona panel with build-personas

This is a simulated session. Waypoint, Sam Rivera and every signal are invented for the worked example. An agent ran the skill and played Sam Rivera answering, in character, from what the workspace says Sam knows and wants.

## Asked

"Build our personas from the signals", Sam Rivera, 2 December 2026.

## Station

context, skill build-personas. Action class write-workspace-draft (Green): every file written is a draft inside the workspace. Nobody on a validation plan was contacted; that is Sam Rivera's to do (publish-or-send, Red).

## Inputs passed

- signals: `signals/2026-11-18-guide-interviews.md`, `signals/2026-11-20-competitor-pricing.md`, `signals/2026-11-24-support-thread-export.md`, `signals/2026-11-26-app-store-reviews.md`, `signals/2026-11-30-booking-funnel.csv`, `signals/2026-11-30-group-requests.csv`
- metrics: `record/metrics/listing-funnel.csv`, `record/metrics/marketplace-monthly.csv`
- context: `context/product-brief.md`, `context/strategy.md`, `context/glossary.md`
- vertical starter: `.factory/config.yaml` names `marketplaces`, but no `verticals/` folder exists in this install, so there was no starter `segments.md` to read.
- decisions: `decisions/` is empty.
- existing personas: none; `context/personas/` was empty.

## Gate

- Action class of the writes: write-workspace-draft, Green.
- Autonomy level: 1.

## Step 1. The material and the mode

Distinct people in the signals:

| Signal | People | Side |
|---|---|---|
| Guide interviews | 6 (three solo guides, a new guide, two outfitters) | guide |
| Support thread | 15 travellers, one per ticket | traveller |
| App store reviews | 20 reviewers: 12 travellers, 7 guides, 1 unclear | both |
| Competitor pricing | none; public pages | neither |
| Booking funnel, group requests, listing funnel, marketplace monthly | none; weekly or monthly counts | neither |

Recommended mode: synthesis wherever the signals reach, interview for the one traveller type they barely cover (an organiser booking a team day: one ticket and one review).

Sam Rivera answered: "Agreed. Use synthesis wherever the signals reach. I'll answer for the corporate organiser; we have one ticket and one review on them, and I've heard the outfitters talk about team days." Taken.

## Step 2. Segment first

Proposed six candidate axes: side, scale, channels, trip length, experience, and risk of the terrain. Recommended keeping all six, with risk of terrain as an axis because guides split on group bookings along it. Also proposed the grid (rows side and scale, columns channels) and the first-time traveller as the deliberate gap, with lapsed guides as the alternative.

Sam Rivera answered: "Drop risk of terrain. Guides already set the group size, so it's a line in the personas, not an axis. Five is enough." Changed: moved to "Considered and dropped".

Sam Rivera answered, on the gap: "First-time traveller. Bet 2 is aimed at them and it ships this half. Lapsed guides matter too, but they aren't on any list we interview from. Note them as a blind spot and I'll raise it at research planning." Taken.

## Step 3. The roster

Proposed:

| Id | Name | Set | Cell | Mode | Signals | Expected evidence |
|---|---|---|---|---|---|---|
| PER-001 | The solo guide whose real calendar lives elsewhere | panel | guide-solo-several | synthesis | interviews, reviews, support, competitors | high |
| PER-002 | The outfitter's booking manager | panel | guide-outfitter-several | synthesis | interviews, support, competitors | high |
| PER-003 | The new guide in a first season | panel | guide-solo-main | synthesis | interviews, reviews, listing funnel | high |
| PER-004 | The traveller who plans around the trip | panel | traveller-self-several | synthesis | support, reviews, booking funnel | high |
| PER-005 | The parent booking for the family | panel | traveller-group-main | synthesis | support, reviews, interviews, group requests | high |
| PER-006 | The corporate team organiser | panel | traveller-group-several | interview | Sam's answers, one ticket, one review | low, proto |
| PER-007 | Seat: the outfitter owner who decides where to list | seat | guide-outfitter-several | synthesis | interviews, competitors, strategy | high |
| PER-008 | Seat: the lead guide who makes the safety call | seat | guide-solo-several | synthesis | interviews, reviews, support, strategy | high |
| seat | The budget holder who signs off a team day | seat | traveller-group-several | interview | Sam's answers only | very low, proto |
| PER-009 | Anti-persona, from two candidates | anti | guide-outfitter-several | synthesis | strategy, interviews | middling |

Anti-persona candidates: (a) the operator who wants Waypoint to run the business, from the strategy's "What we will not do"; (b) the guide who would leave for a lower commission. Recommended (a).

Sam Rivera answered, on the budget holder seat: "Leave the budget holder inside the corporate organiser for now. A proto seat on top of a proto organiser is two guesses stacked." Overruled: no separate seat; PER-006 names the budget holder under "Power over the decision".

Sam Rivera answered, on the anti-persona: "(a). The strategy already says we won't be their back office. The commission line is about competitors, not a kind of user." Taken.

Sam Rivera answered, on the roster as a whole: "Confirmed. Go and write them."

## Step 4. Interview for PER-006

Run with the interview engine: one question per turn, each with a recommended answer. Branches: who books, size and timing, payment, approval, the worst day, what makes them switch, how they talk, how they are judged.

| # | Question | Recommended | Sam Rivera answered | Result |
|---|---|---|---|---|
| 1 | Who books a team day: an office manager or team lead doing it on the side, or an HR or events person who does it often? | Office manager on the side, from the one ticket we have [E: signals/2026-11-24-support-thread-export.md] | "Mostly an office manager or a team lead doing it on the side. HR or an events person only in bigger firms." | taken |
| 2 | How big, and how far ahead? | 10 to 20 people, booked four to eight weeks ahead | "10 to 20, yes. But they book later than you'd think, two to four weeks, because they wait for the date to be agreed internally." | changed |
| 3 | How do they pay? | Company card, one payment | "Invoice for anything over a few hundred pounds. The card only in small firms. One payment either way." | changed |
| 4 | Who signs? | A budget holder approves the spend before booking | "Yes, and they want a quote in writing to approve against." | taken |
| 5 | What is the worst day? | A weather cancellation on the morning, with the team booked off work | "That, and the half of the team who aren't fit or don't want to go. The organiser gets blamed for both." | taken |
| 6 | What makes them switch? | Whoever replies with a quote first | "They don't shop around much. They go back to whoever ran last year's day if it went well. The first booking is the hard one." | overruled |
| 7 | What words do they use? | "Team day", "away day" | "Away day, team day, and they ask about 'all abilities'." | taken |
| 8 | How are they judged? | Everyone turns up and the manager is pleased | "Nobody drops out, nobody gets hurt, and it comes in under budget." | taken |

Every answer is labelled `[A]` in PER-006, because it rests on Sam Rivera's belief, not a source. Sam Rivera read the persona and agreed it says what was meant.

## Step 5. Validation plans

Written for PER-006 (in its file) and for the deliberate gap (in `context/personas/README.md`). Test cards carry a short plan of real sessions.

## Step 6. Import

Not run: no existing persona documents.

## Step 7. Tests

No sub-agent tool was available to this run, so the calibration answers were written in sequence, one persona at a time, each from its own file only, with the others set aside. The answers are in `factory/runs/RUN-2026-12-02-1/calibration.md`; the table and marks are in the README.

Merge proposal, PER-001 and PER-002 (same on four of five questions). Sam Rivera answered: "Keep both. They agree on the calendar because the calendar is the problem. They split on groups, payouts and who decides, and the strategy has a goal for outfitters alone. Note the overlap so councils don't count it twice." Declined; overlap noted in the README.

Realism, against the strategy's call that group bookings get research and no build time this half (`context/strategy.md`, approved 1 December 2026; `decisions/` is empty, so Sam Rivera named this as the recent real decision):

- PER-002: Sam Rivera answered: "Sounds right. That's exactly what she'd say: fine, but read our calendar first."
- PER-001: Sam Rivera answered: "Sounds right. The ratio point is the one they all make."
- PER-005: Sam Rivera answered: "Off. Families in our signals grumble and stay. One booked through a private listing and one still gave four stars. What loses them is a ruined day, not the seat-by-seat booking." Correction applied to PER-005's "What makes them switch or quit", with a change log line.

The skill asks for each correction to be logged in `references/corrections.md` in the skill's install. This run writes only inside the workspace, so the correction is logged here and in the README instead.

Safety scan: run over every persona file, the README and `context/segments.md` for the names in the signals, places smaller than a region, employers, contact details and unique figures. Clean. Figures unique to one person were written as bands from the start: one office manager's weekly hours as "several hours a week", one guide's weekly copying time as "the best part of an hour", and one outfitter's share of bookings as "between a quarter and a third". Places are regions, never towns.

## Step 8. The four sets

Panel PER-001 to PER-006; seats PER-007 and PER-008; anti-persona PER-009; test cards PER-010 to PER-014. Sam Rivera answered, on the test cards and seats: "Fine. Cast the novice and the slip of the finger first when we test booking changes."

## Step 9. Keep current

Not run: there was no existing panel.

## Notes on counting

- `evidence_count` counts distinct signal, metric and context files cited by `[E]` labels. It leaves out this run record, which change log lines cite for who approved what.

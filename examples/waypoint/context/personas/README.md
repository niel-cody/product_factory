---
id: CTX-005
type: context
title: Persona panel for Waypoint
status: draft
station: context
owner: Sam Rivera
links: [CTX-004, CTX-001, CTX-002]
sources: [signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, context/strategy.md, record/metrics/marketplace-monthly.csv, factory/runs/RUN-2026-12-02-1/calibration.md, factory/runs/RUN-2026-12-05-2/safety-scan.md]
evidence: 0.4
updated: 2026-12-07
graded: pass
light: green
---

# Persona panel

Six personas sit on the user panel: five built from the signals and one proto-persona from an interview. The panel's evidence share is 0.74, and the five synthesis personas average 0.80. [I]

Counts and shares on this page are read from each persona file's frontmatter, not typed from memory. [I]

## Roster

| Id | Name | Set | Cell | Evidence | Proto | Sources | Last validated | File |
|---|---|---|---|---|---|---|---|---|
| PER-001 | The solo guide whose real calendar lives elsewhere | panel | guide-solo-several | 0.81 | no | 4 | 2026-12-05 | `solo-guide.md` |
| PER-002 | The outfitter's booking manager | panel | guide-outfitter-several | 0.81 | no | 4 | 2026-12-05 | `outfitter-booking-manager.md` |
| PER-003 | The new guide in a first season | panel | guide-solo-main | 0.77 | no | 3 | 2026-12-05 | `new-guide.md` |
| PER-004 | The traveller who plans around the trip | panel | traveller-self-several | 0.80 | no | 3 | 2026-12-05 | `traveller-who-plans-around-the-trip.md` |
| PER-005 | The parent booking for the family | panel | traveller-group-main | 0.82 | no | 4 | 2026-12-05 | `family-organiser.md` |
| PER-006 | The corporate team organiser (proto) | panel | traveller-group-several | 0.40 | yes | 4 | 2026-12-05 | `corporate-team-organiser.md` |
| PER-007 | Seat: the outfitter owner who decides where to list | seat | guide-outfitter-several | 0.78 | no | 3 | 2026-12-05 | `seat-outfitter-owner.md` |
| PER-008 | Seat: the lead guide who makes the safety call | seat | guide-solo-several | 0.73 | no | 5 | 2026-12-05 | `seat-lead-guide-safety-call.md` |
| PER-009 | The operator who wants Waypoint as a back office (proto) | anti | guide-outfitter-several | 0.36 | yes | 2 | 2026-12-06 | `anti-operator-wants-a-back-office.md` |
| PER-010 | Rushed expert: the booking manager in half-term week (proto) | test | guide-outfitter-several | 0.13 | yes | 1 | 2026-12-05 | `test-rushed-expert.md` |
| PER-011 | First-day novice: the new guide listing a first trip (proto) | test | guide-solo-main | 0.59 | yes | 2 | 2026-12-05 | `test-first-day-novice.md` |
| PER-012 | Keyboard-only user: the booking manager who never uses a mouse (proto) | test | guide-outfitter-several | 0.08 | yes | 1 | 2026-12-05 | `test-keyboard-only.md` |
| PER-013 | Screen-reader user: the traveller who listens to the trip page (proto) | test | traveller-self-several | 0.23 | yes | 2 | 2026-12-05 | `test-screen-reader.md` |
| PER-014 | Slip of the finger: the parent booking five seats one-handed (proto) | test | traveller-group-main | 0.17 | yes | 2 | 2026-12-05 | `test-slip-of-the-finger.md` |

Sets: panel, seat, test, anti. Proto is "yes" under 0.60 evidence. Test cards sit under the bar on purpose: they are testing devices and never count towards the panel. Sources counts the distinct signal, metric and context files a persona cites as evidence. Change log lines carry no labels and do not count towards any share. [I]

## The grid

Rows: side and scale together. Columns: channels. From `context/segments.md`, where the axes and the reasons for each cell are set out. Every cell is covered, a gap that matters, or not a target. [I]

| | Waypoint is their main route | One route of several |
|---|---|---|
| Guide working alone | covered: PER-003 The new guide in a first season | covered: PER-001 The solo guide whose real calendar lives elsewhere |
| Outfitter office (several guides) | not a target: Waypoint reads an outfitter's calendar and does not replace it | covered: PER-002 The outfitter's booking manager |
| Traveller booking for self or partner | **gap that matters**: the first-time traveller | covered: PER-004 The traveller who plans around the trip |
| Organiser booking for a group | covered: PER-005 The parent booking for the family | covered: PER-006 The corporate team organiser (proto) |

## User panel

These six sit on councils and on `user-panel-review`. [I]

- PER-001 The solo guide whose real calendar lives elsewhere
- PER-002 The outfitter's booking manager
- PER-003 The new guide in a first season
- PER-004 The traveller who plans around the trip
- PER-005 The parent booking for the family
- PER-006 The corporate team organiser (proto)

PER-001 and PER-002 agree on four of the five calibration questions, all about the calendar. On any calendar or availability question, count them as one voice, not two. [E: factory/runs/RUN-2026-12-02-1/calibration.md]

PER-001 and PER-004 agree on three, about cancellations, who signs off and what a good week looks like. On those, count them as one voice too. [E: factory/runs/RUN-2026-12-02-1/calibration.md]

The two seats, PER-007 and PER-008, were not calibrated: the questions test personas who use the product, and seats are tested on what they pay, sign and can block. PER-007 rests on the same two interviews as PER-002, so on calendar questions count them as one voice until a calibration run says otherwise. [I]

## Buyer and blocker seats

| Seat | Persona | Pays | Signs | Can say no | On what grounds |
|---|---|---|---|---|---|
| Outfitter owner | PER-007 | yes, 12% of every fare | yes, which channels the business lists on | yes | can take the business off Waypoint; one outfitter has weighed doing so for its busiest month |
| Lead guide on the day | PER-008 | no | no | yes | safety: whether a trip runs, the group size for the terrain, and who can come |
| Traveller paying the fare | PER-004 (panel) | yes | no | no, not formally | none formally; they stop booking after repeated cancellations |
| Family organiser paying for everyone | PER-005 (panel) | yes | no | no, not formally | none formally; a ruined day turns into a one-star review |
| Team-day budget holder | inside PER-006 (proto) | the company pays, through the organiser | yes, against a written quote | yes | can refuse the spend; not split out as a seat, by Sam Rivera's choice |

Each row matches the "Power over the decision" section of its persona file and the seat lines at the top of PER-007 and PER-008. The budget holder rests on Sam Rivera's interview answers and is an assumption. [I]

## Anti-persona

PER-009 The operator who wants Waypoint as a back office (proto). A guiding business that wants Waypoint as its booking system, rota and accounts. It has been a proto-persona since 3 December 2026, its evidence share is 0.36, and it carries a validation plan. [I]

The strategy's "What we will not do" made the call behind it: Waypoint reads an outfitter's calendar and does not replace it. [E: context/strategy.md]

## Test personas

| Card | Type | Grounded in | Cast for |
|---|---|---|---|
| PER-010 (proto) | Rushed expert | PER-002 | any change to blocking, cancelling or bulk updates in the guide calendar |
| PER-011 (proto) | First-day novice | PER-003 | every test run; first on listing and payout screens |
| PER-012 (proto) | Keyboard-only user | PER-002 | every accessibility pass, and the guide calendar |
| PER-013 (proto) | Screen-reader user | PER-004 | every accessibility pass, and trip pages that show rules |
| PER-014 (proto) | Slip of the finger | PER-005 | anything that moves money: checkout, deposits, refunds and group booking |

Casting follows the skill's rule: a novice every time, a rushed expert where the change replaces an old habit, keyboard and screen-reader cards on every accessibility pass, and the slip of the finger wherever money moves. [I]

## Gaps and validation plans

| Gap or proto | Why it matters | Plan | Due |
|---|---|---|---|
| The first-time traveller (gap that matters, the deliberate gap) | Bet 2 puts the rules on the trip page for people who have not seen them, and 14,387 checkout starts in 12 weeks did not end in a booking | Below | 2027-03-02 |
| PER-006 The corporate team organiser (proto) | Group requests run at about 15 a week, and team days are a large share of one outfitter's weekday trade | In its file | 2027-03-02 |
| PER-009 The operator who wants Waypoint as a back office (proto) | The anti-persona sets a boundary on the roadmap, and its stance is our reading of two outfitters' requests | In its file | 2027-03-02 |
| PER-005's "ruined day" line (an inference behind a realism correction) | Councils will lean on what makes families leave | In its file | 2027-03-02 |
| Outfitter on Waypoint alone (not a target) | A choice: the strategy says Waypoint will not become an outfitter's booking system | None: not a target | none |
| Lapsed guides and price-led guides (blind spot, not a cell) | 2,262 registered against 1,412 active in November; the interviews only invited active guides, and half of them were silent on commission | Sam Rivera raises it at research planning | 2027-01-15 |

Sources for the numbers in the table:

- The strategy's bets and its "will not do". [E: context/strategy.md]
- Checkout starts and bookings over the 12 weeks to 29 November. [E: signals/2026-11-30-booking-funnel.csv]
- 175 group requests in 12 weeks, about 15 a week. [E: signals/2026-11-30-group-requests.csv]
- Team days as a large share of one outfitter's weekday trade, and three of six guides silent on commission. [E: signals/2026-11-18-guide-interviews.md]
- Registered and active guides in November. [E: record/metrics/marketplace-monthly.csv]

### Validation plan for the first-time traveller

- Talk to: at least three travellers who made their first Waypoint booking in the last 90 days, and at least three who started a checkout and did not finish.
- Find them: first-time bookers from the bookings list; checkout leavers through a one-question exit prompt that asks for consent to a call. Sam Rivera makes every contact.
- Five questions, each about something they did:
  1. Tell me about the last time you booked a guided trip with someone new. What did you look at before you paid? Confirms or kills: first-timers read the trip page, not the terms.
  2. On that trip, what did you take "confirmed" to mean? Confirms or kills: first-timers read it as "will run", as repeat travellers did.
  3. What did you check about the guide, and where did you look? Confirms or kills: qualification is the first trust question.
  4. Was there a moment you nearly stopped? What was on the screen? Confirms or kills: leavers stop at the deposit, the balance date or a policy.
  5. What did you book around the trip, such as travel, a hotel or time off, and when? Confirms or kills: first-timers commit costs before the trip is sure to run.
- Done by: 2027-03-02.

## Tests

- 2026-12-02: calibration, six panel personas, five questions each, answered in sequence from each file alone (no sub-agents available). PER-001 and PER-002 were the same on four questions; a merge was proposed and Sam Rivera declined it. PER-001 and PER-004 were the same on three; kept, overlap noted above. [E: factory/runs/RUN-2026-12-02-1/calibration.md]
- 2026-12-02: realism, three answers to the strategy's call that group bookings get research and no build time this half. PER-002 sounds right; PER-001 sounds right; PER-005 off, and the corrected answer is in the same file. [E: factory/runs/RUN-2026-12-02-1/calibration.md]
- 2026-12-03: the corrected PER-005 line was itself relabelled as an inference in the rework, and a validation plan added for it. [I]
- 2026-12-05: safety scan of every persona file, this README and `context/segments.md`, re-run after the audit: no names, contact details, employers or places smaller than a region; figures unique to one person or firm written as bands. Every synthesis persona cites at least two people. [E: factory/runs/RUN-2026-12-05-2/safety-scan.md]
- The calibration and realism marks date from 2 December and the safety scan from 5 December. Neither was re-run after the reworks and edits of 3 to 7 December; we assume they still hold, since those changed labels, wording and reasoning, not what any panel persona does or wants. PER-009 gained a goal and a frustration on 6 December, from the interviews, and is not in the calibration set. [A]

Calibration, same or different per question (same means the answers would lead to the same product decision). The marks were made by the agent that wrote the personas, with no second rater, so this test is not independent. [I]

| Pair | 1 | 2 | 3 | 4 | 5 | Same |
|---|---|---|---|---|---|---|
| PER-001 / PER-002 | same | same | same | different | same | 4 |
| PER-001 / PER-003 | different | different | different | same | different | 1 |
| PER-001 / PER-004 | different | different | same | same | same | 3 |
| PER-001 / PER-005 | different | different | different | different | same | 1 |
| PER-001 / PER-006 (proto) | different | different | different | different | different | 0 |
| PER-002 / PER-003 | different | different | different | different | different | 0 |
| PER-002 / PER-004 | different | different | same | different | same | 2 |
| PER-002 / PER-005 | different | different | different | different | same | 1 |
| PER-002 / PER-006 (proto) | different | different | different | different | different | 0 |
| PER-003 / PER-004 | different | different | different | same | different | 1 |
| PER-003 / PER-005 | different | different | different | different | different | 0 |
| PER-003 / PER-006 (proto) | different | different | different | different | different | 0 |
| PER-004 / PER-005 | different | different | same | different | same | 2 |
| PER-004 / PER-006 (proto) | same | different | different | different | different | 1 |
| PER-005 / PER-006 (proto) | different | different | different | different | different | 0 |

Realism marks:

| Persona | Answer in short | Mark | What changed |
|---|---|---|---|
| PER-002 | Fine, keep quoting team days off Waypoint, but read our calendar first | sounds right | nothing |
| PER-001 | Good; my ratio means I would turn groups down; let me set the limit later | sounds right | nothing |
| PER-005 | I'd take the family's day to a site that lets us book together | off | the switch line now says families work round it and book anyway; what makes them leave is labelled an inference and sits in a validation plan |

## Proposed changes

Contradictions from new signal, waiting for a person. Nothing here is applied until they agree.

| Persona | Line | New evidence | Proposed change | Decision |
|---|---|---|---|---|
| none yet | | | | |

## The call

**The first-time traveller is the gap that matters most, and the plan above should run before bet 2's trip-page wording is settled.** [I]

- Baseline: a panel of six with an evidence share of 0.74, one proto-persona on it (PER-006), and no persona for the first-time traveller. [I]
- Baseline: 14,387 of 39,362 checkout starts in the 12 weeks to 29 November did not end in a booking. [E: signals/2026-11-30-booking-funnel.csv]
- The file counts starts, not people, and no traveller in the signals describes leaving a checkout. [I]
- Trade-off: until the plan runs, bet 2's wording is judged by PER-004 and PER-005, who know the rules because the rules burnt them. The team decides what a first-timer needs to see on guesses. [I]
- Trade-off: six conversations take Sam Rivera's time in January and February, the peak of the ski touring season. [I]
- Confidence in the call: medium, 0.6. [I]
- Why not higher: the guide side rests on six interviews recruited from active guides, two of whom had raised a support ticket, so it leans to guides who talk to us. [E: signals/2026-11-18-guide-interviews.md]
- Why not higher: the traveller side rests on 15 tickets the support lead flagged for product review. [E: signals/2026-11-24-support-thread-export.md]
- A flagged sample leans to complaints. [I]
- What would change it: interviews with lapsed guides and first-time travellers would raise it; finding that the two outfitters we interviewed, with teams from a handful to about a dozen guides, are unusual among outfitters would lower it. [I]
- Check date: 2027-03-02. Read on that date: whether the first-time traveller plan has run with at least six people, and whether PER-006 (proto)'s plan has run with at least three. [I]

## Change log

Metadata, not claims: these lines carry no labels and do not count towards the evidence share.

- 2026-12-02: written in RUN-2026-12-02-1.
- 2026-12-03: reworked in RUN-2026-12-03-2 with the grader's findings from RUN-2026-12-02-1: shares and roster re-read from the files; cells marked covered, gap that matters or not a target; the seats table aligned with the persona files; PER-009 now a proto-persona; test lines cite the calibration file and the new safety scan instead of the run record; the outfitter line in "what would change it" corrected. Sam Rivera answered: "Rework it with the findings."
- 2026-12-04: Sam Rivera edited this file after the second grade (RUN-2026-12-03-2) found faults; re-graded in RUN-2026-12-04-2.
- 2026-12-05: audited in RUN-2026-12-05-2, every evidence label checked against the file it cites. Roster re-read from the persona files; the PER-009 name matches its file; the safety line re-dated to the new scan, which is now in sources; the sources sentence and one confidence line split one claim per label; validation plan labels removed. Sam Rivera answered: "Stop patching what each grader finds. Go through every evidence label against its source before the next grade."
- 2026-12-06: Sam Rivera edited after the fourth grade (RUN-2026-12-05-2); re-graded in RUN-2026-12-06-2.
- 2026-12-07: Sam Rivera edited after the fifth grade (RUN-2026-12-06-2); re-graded in RUN-2026-12-07-2.
- 2026-12-20: maintenance, no new evidence. PER-001, PER-005 and PER-009 were recounted after a label in each change log went into backticks: 0.81, 0.82 and 0.36. The panel's share is 0.74 (248 of 336 labels); the synthesis average stays 0.80.

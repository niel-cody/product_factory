---
id: RUN-2026-12-03-1
type: run
title: Sweep the signals folder with feedback-to-idea
status: draft
station: signal
owner: Sam Rivera
links: [CTX-002, CTX-003]
sources: [signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv]
updated: 2026-12-03
graded: none
light: green
---

# Sweep the signals folder with feedback-to-idea

This is a simulated session. Waypoint, Sam Rivera and every signal are invented for the worked example. An agent ran the skill and played Sam Rivera answering, in character, from what the workspace says Sam knows and wants.

## Asked

"Turn the signals into ideas", Sam Rivera, 3 December 2026, pointing at `signals/`.

## Station

signal (stage discover), skill feedback-to-idea, as a sweep. Action class write-workspace-draft (Green): two draft ideas, a triage table and this record, all inside the workspace. The ideas adapter is files, so no write is Amber. No reply was sent to anyone (publish-or-send, Red). No persona file was changed.

## Inputs passed

- signals: every file in `signals/`, six in all.
- ideas: none; `ideas/` held only `.gitkeep`.
- earlier triage tables: none; the only earlier run, `factory/runs/RUN-2026-12-02-1/`, built the persona panel.
- context: `context/personas/` (the panel and its README), `context/segments.md`, `context/glossary.md`, `context/strategy.md`, `context/product-brief.md`.
- vertical starter: `.factory/config.yaml` names `marketplaces`, but no `verticals/` folder exists in this install, so there was no `metrics.md` to read. Baselines came from the signals and `record/metrics/`.
- done_when: as in `factory/line.yaml` for station signal.

## Gate

- Action class of the writes: write-workspace-draft, Green.
- Autonomy level: 1.

## Step 1. The signal list and the context read

Six files, all unprocessed: no idea cites any of them and no triage table exists. Read the panel README and the six panel personas, the two seats, segments, glossary, strategy and product brief.

## Step 2. Extraction

The six files hold 56 items or item themes: six interviews split by theme, 15 tickets plus the support lead's figure, 20 reviews, six competitor rows and three figures from the two CSVs. Each has its problem, persona, evidence and strength in `factory/runs/RUN-2026-12-03-1/triage.md` and, for the two ideas, in their evidence tables.

No sub-agent tool was available, so with more than ten signals the batches ran in sequence, one file at a time, and steps 3 to 6 ran in one pass.

CSV figures, computed here:

- Booking funnel, all 12 rows: 656 double-bookings in 24,975 bookings (2.6%); 203 in 8,408 in the first four weeks (2.4%); 230 in 8,337 in the last four (2.8%); 921 guide cancellations, 265 of them not double-bookings.
- Group requests, all 12 rows: 175 requests, 41 converted (23%); weekly medians of group size from 6 to 12; 54 requests in the first four weeks and 68 in the last four.

## Step 3. De-duplication

No ideas existed in any status, so the first item of each theme had no match and every later item was matched against the two new ideas. Searched on the problem's nouns and the glossary's synonyms: calendar, availability, block, double-booking, clash, overbooking; group, private departure, organiser, private day, exclusive.

Closest-match calls worth recording:

- Group bookings and calendar sync are distinct. A group cannot book as one even when the calendar is right, and a double-booking happens to a single seat. Linked both ways, not merged.
- Departures closed on a spreadsheet but left open on Waypoint (interview 5) attach to IDEA-002: the spreadsheet and Waypoint disagree.
- A one-day weather cancellation that has to be copied to three places (interview 2) attaches to IDEA-002 for the copying. Telling every traveller at once is held separately.

## The between case (asked once)

Hold expiry (interview 5, ticket 48488, review 9) sat between IDEA-002 and a new idea. Closest match shown: IDEA-002, because a seat went back on sale and sold under a traveller. Recommended attaching it.

Sam Rivera answered: "No, keep holds out of calendar sync. Nothing outside Waypoint caused those. Our own 48-hour rule ended them and nobody was told. That's the same as the weather rule and 'confirmed': things we know and don't show. Hold it with those."

Taken: the three hold rows are held with the trip rules theme.

## Step 4. The panel check

| Signal group | Persona | Mark |
|---|---|---|
| Interviews, reviews and tickets on the calendar | PER-001, PER-002, PER-004 | consistent |
| Interview 4 on the calendar | PER-003 | consistent: sync matters less while Waypoint is the only channel |
| Family group requests (ticket 48412, review 8) | PER-005 | consistent |
| Guides cautious on groups (interviews 1, 3, 5; review 16) | PER-008 | consistent |
| Team group requests (ticket 48302, review 14) | PER-006 | contradicting, see below |
| Club group request (ticket 48467) | none | outside the panel: possible gap for `build-personas` |
| First booking on Waypoint (ticket 48211), first guided trip (ticket 48426) | none | outside the panel: the deliberate gap, with a validation plan due 2027-03-02 in `context/personas/README.md` |

Proposed change, waiting for a person. The skill would append it to the persona file's comments section, but this run was told not to edit the persona files while they are being graded, so it sits here instead:

- 2026-12-03, feedback-to-idea, proposed change (waits for a person):
  - Persona: PER-006, `context/personas/corporate-team-organiser.md`, "Snapshot and grid position", the Channels line.
  - Line: "Channels: one route of several. Team requests in the signals ended in email quotes and bank transfers off Waypoint."
  - Proposed: "Channels: one route of several. Most team requests in the signals ended off Waypoint, in an email quote and bank transfer; one team of 11 booked on Waypoint through a guide's one-off private trip."
  - Evidence: ticket 48302 ended in an email quote off Waypoint; review 14 is a team of 11 that booked a private trip on Waypoint after a few messages; two outfitters quote team days by email and take bank transfers.
  - Effect: none on the evidence share, because both lines are labelled evidence. The line stops overstating. The same sentence appears in `context/segments.md` (the grid's last bullet), which may need the same change.

Sam Rivera answered: "Leave it with me. The personas are being graded and I don't want them moving underneath the grader. I'll take it when the grade is back."

## Step 5. The outline

| Signal | Problem | Persona | Closest idea | Action | Draft title (characters) |
|---|---|---|---|---|---|
| Interviews 1, 2, 3, 5, 6; tickets 48211, 48240, 48318, 48390, 48451, 48502; reviews 1, 3, 7, 10, 12, 18; funnel; competitor sync row | Availability on Waypoint is a hand-typed copy of the real calendar, so it goes stale and seats are double-sold | PER-001, PER-002, PER-004 | none | create | Calendar sync to stop guides double-booking trips (49) |
| Interviews 2, 4, 6 (and 1, 3, 5 as the constraint); tickets 48302, 48412, 48467; reviews 8, 14, 16; group requests; competitor private departure row | An organiser cannot book a group as one, so group trade goes off Waypoint or through one-off listings | PER-005, PER-006, PER-002, PER-008 | none | create | Private departures so a group books and pays as one (51) |
| Trip rules, money and listing, safety paperwork, weather messaging, difficulty words | See the held themes in the triage table | various | none | held | Show travellers what can stop a trip before they book (53), for trip rules only |
| Reviews 2, 6, 17, 19; review 13; commission row; checkout figure | Praise, out of scope, or no problem stated | n/a | none | ignore | n/a |

Characters counted with a script, not estimated.

Sam Rivera answered: "Go on the two ideas. Hold the rest, and don't ignore any of it. Trip rules is bet 2 and has plenty behind it, but I want it as its own intake next week, read against the strategy, not tacked on to today's. Money and safety can wait for the sweep after."

## Step 6. Writes

- New: IDEA-002, `ideas/IDEA-002-guide-calendar-sync.md`, strength 4.
- New: IDEA-001, `ideas/IDEA-001-private-group-departures.md`, strength 4.
- Triage: `factory/runs/RUN-2026-12-03-1/triage.md`.

Persona files are cited in each idea with evidence labels and listed in `sources`, but kept out of `links`, as the run was told.

## Step 7. Check and grade

Checked against the skill's definition of done before hand-off. Handed to `verify-before-send` as a separate grader; this run does not grade its own work and writes no `grader.md`.

## Step 8. Close the loop

Track record rows written for both ideas in `record/track-record.md`.

Draft replies (Red: not sent; Sam Rivera sends them):

- To the support lead who flagged the 15 tickets: "Thanks for these: the six double-bookings are now evidence on our calendar sync idea (IDEA-002), the three group requests on private departures (IDEA-001), and the policy tickets are held for next week's trip rules intake."
- To the six interviewed guides: "Thank you for your time in November: what you told us about copying your calendar into Waypoint is now logged as our calendar sync idea, and groups as a separate idea we are researching."

Next steps offered:

- IDEA-002 and IDEA-001: `research-brief`. Both are at strength 4, but neither has research attached, so neither is ready for `idea-to-verdict` yet.
- The trip rules theme: a feedback-to-idea intake next week, as Sam Rivera asked.

Signal that compounds: Trailhaus appears in the calendar evidence, the group evidence and the trip rules theme (its weather box). A competitor note would serve all three, rather than leaving it on one idea.

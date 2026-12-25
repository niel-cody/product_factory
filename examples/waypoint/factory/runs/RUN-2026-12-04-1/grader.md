---
id: RUN-2026-12-04-1-grade
type: run
title: Grade for IDEA-001 and IDEA-002 at station signal
status: draft
station: signal
owner: Sam Rivera
links: [IDEA-001, IDEA-002]
sources: [ideas/IDEA-001-private-group-departures.md, ideas/IDEA-002-guide-calendar-sync.md, factory/runs/RUN-2026-12-04-1/triage.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md, context/personas/corporate-team-organiser.md]
updated: 2026-12-04
graded: none
light: green
---

# Grade for IDEA-001 and IDEA-002 at station signal

## Inputs
- Output: `ideas/IDEA-001-private-group-departures.md`, `ideas/IDEA-002-guide-calendar-sync.md`, the corrected triage table `factory/runs/RUN-2026-12-04-1/triage.md`, and the two feedback-to-idea rows for IDEA-001 and IDEA-002 in `record/track-record.md`.
- Done when: "idea has problem, hypothesis, success metric and at least one source, and is de-duplicated against every other idea"
- Definition of done: skills/feedback-to-idea/SKILL.md (that section only), with the idea format and strength ladder in `skills/feedback-to-idea/references/idea-format.md`.
- Sources read: the six files in `signals/`, `record/metrics/marketplace-monthly.csv`, `context/strategy.md` (CTX-002), `context/glossary.md` (CTX-003), `context/personas/README.md` (CTX-005), and `context/personas/corporate-team-organiser.md` (PER-006, read only to look for the proposed change the triage table names). Persona ids PER-001 to PER-008 checked for existence. Not read: `factory/runs/RUN-2026-12-02-1/input.md` and `factory/runs/RUN-2026-12-04-1/input.md`, which the ideas cite as evidence (run files, so unverifiable by rule).
- Destination: the outputs stay as drafts in the team's workspace. The next action is the caller copying `graded` and `light` into the two draft ideas, then the research station: both `write-workspace-draft`, Green in `factory/reversibility.yaml`.
- Plan: 48 numbers in the ideas and 14 in the triage table; 95 evidence claims, 29 inferences and 9 assumptions across the two ideas; 59 triage rows; 4 links and 19 source paths. Passes run in sequence, one idea at a time, then the triage table and the track record rows.

## Checks

### IDEA-001 Private departures so a group books and pays as one

| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, hypothesis, success metric (three measures, each with a baseline) and 10 sources; de-duplicated against IDEA-002 and the held trip rules theme |
| Definition of done | pass | Title 51 characters, sentence case, capability first; quotes verbatim and reduced to roles; strength 4 on the ladder (see finding 1 on the reason given); closest idea named with the reason it was not merged; persona item covered under the triage table |
| Numbers | pass | 26 traced, 0 wrong, 0 untraced |
| Claims | pass | L1 7, L2 5, L3 39, L4 0, L5 2, L6 0; unverifiable 2 (run files); unsupported 0. Two minors below |
| Labels | pass | evidence share stated 0.71, recomputed 55 of 77 = 0.71 (17 inferences, 5 assumptions). One minor below |
| Contract | pass | Baseline, trade-off, confidence with what would lower it, check date with what is read |
| Frontmatter | pass | All required fields present; owner matches the workspace owner; `graded: none` before this grade |
| Links | pass | IDEA-002 and CTX-002 exist; PER-002, PER-005, PER-006, PER-008 exist; every source path exists |
| Voice | pass | No em dash, no banned word, headings in sentence case, British spelling |
| Destination | pass | No interviewee or traveller named; one partner's share of trade is unnamed; next action Green |

### IDEA-002 Calendar sync to stop guides double-booking trips

| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, hypothesis, success metric (three measures; the third says "baseline unknown" and where to measure) and 9 sources; de-duplicated against IDEA-001 and the held trip rules theme |
| Definition of done | pass | Title 49 characters, sentence case, capability first; quotes verbatim and reduced to roles; strength 4 fits the ladder; closest idea named with the reason; persona item covered under the triage table |
| Numbers | pass | 22 traced, 0 wrong, 0 untraced |
| Claims | pass | L1 4, L2 4, L3 27, L4 0, L5 3, L6 1 (the panel README, reported accurately); unverifiable 1 (run file); unsupported 0. One minor below |
| Labels | pass | evidence share stated 0.71, recomputed 40 of 56 = 0.71 (12 inferences, 4 assumptions) |
| Contract | pass | Baseline, trade-off, confidence with what would lower it, check date with what is read |
| Frontmatter | pass | All required fields present |
| Links | pass | IDEA-001 and CTX-002 exist; PER-001 to PER-004 and PER-007 exist; every source path exists |
| Voice | pass | No em dash, no banned word, headings in sentence case, British spelling |
| Destination | pass | No interviewee or traveller named; next action Green |

### Corrected triage table and track record rows

| Check | Result | Note |
|---|---|---|
| Done when | pass | Not a station output on its own; it carries the de-duplication the station asks for |
| Definition of done | pass | Every signal file is on the list: 59 rows, each with one action. 24 rows are `held`, a fourth outcome the definition of done does not name; each is a person's recorded choice with the theme it waits under, so every signal is accounted for once. Not counted as a finding. Two minors below |
| Numbers | pass | 14 traced, 0 wrong: 59 rows; 2 created, 25 attached (16 to IDEA-002, 9 to IDEA-001), 24 held, 8 ignored; titles of 49, 51 and 53 characters; 656 of 24,975; 265 other cancellations; 14,387 unfinished checkouts; 175 requests, 41 converted |
| Claims | pass | Each row's problem matches its source line |
| Labels | pass | Ignores carry a reason, each one no problem or out of scope under the strategy |
| Contract | pass | The two feedback-to-idea rows carry the call, 0.8 and 0.75, check date 2027-01-02, outcome open; each matches its idea's call section |
| Frontmatter | pass | The triage file has none; the frontmatter standard lists `run` as a type, so a header would let the workspace check read it. Not counted, because neither the done_when nor the definition of done asks for one |
| Links | pass | IDEA-001, IDEA-002, PER-001 to PER-006, PER-008 exist |
| Voice | pass | No em dash, no banned word |
| Destination | pass | Interviews are numbered, not named |

## Findings

### IDEA-001

1. Minor. Claims. Evidence, the strength line under the table. "It stays below 5 because one lost ticket is the only direct evidence that it stops a purchase [E: signals/2026-11-24-support-thread-export.md]" is not what the cited sources say. Evidence: the guide interviews, cited in the same idea, give two more direct cases. Interview 2: the kayak owner takes groups "by phone now because on Waypoint a group has to book seats one by one, and the twelfth person often finds the trip full". Interview 6: the office manager quotes team days by email and takes a bank transfer, and would move them "if I could take a deposit from the organiser and split the group across three guides". Ticket 48302 also ends "No Waypoint booking made". Fix: restate the reason (for example, purchases move off Waypoint rather than being lost outright), or weigh strength 5 against the ladder. The error makes the idea look weaker, not stronger.
2. Minor. Labels. Who it affects, the PER-006 line. "one ticket from a team of 14 and one review from a team of 11 [E: signals/2026-11-24-support-thread-export.md]": the team of 11 is review 14 in `signals/2026-11-26-app-store-reviews.md`, not in the support export. The next sentence cites the reviews file correctly. Fix: cite both files on the first sentence, or cut the review from it.
3. Minor. Claims, unverifiable. Open questions (team invoice line) and the change log. Two `[E]` labels cite run files, `factory/runs/RUN-2026-12-02-1/input.md` and `factory/runs/RUN-2026-12-04-1/input.md`, which the grader may not read and which sit on rung 6 of the source ladder. The persona README (CTX-005) supports a nearby point, that the team budget holder rests on Sam Rivera's interview answers, but not the invoice line itself. Fix: cite the persona file or a signal that records the answer, or relabel the line `[A]`; leave change log lines unlabelled, as the persona README does.

### IDEA-002

1. Minor. Claims. Hypothesis, third sentence. "A competitor reads a guide's calendar feed every 15 minutes today, so the capability is known to work in this market [E: signals/2026-11-20-competitor-pricing.md]." The first half is in the source. The second half is not: the summary's own gaps section says "We do not know how well Trailhaus sync works in practice". What does support "works" is interview 6 ("Trailhaus pulls from the booking system's calendar feed automatically") and interview 1 ("they at least sync my calendar"). Fix: cite `signals/2026-11-18-guide-interviews.md` for the second half, or relabel it `[I]` with that reasoning.
2. Minor. Claims, unverifiable. Change log. The line cites `factory/runs/RUN-2026-12-04-1/input.md` as `[E]`, a run file the grader may not read (rung 6). Fix: leave change log lines unlabelled, which does not move the share (39 of 55 = 0.71).

### Triage table

1. Minor. Definition of done, unverifiable. Counts, "Persona proposals raised: 1, on PER-006 (in `factory/runs/RUN-2026-12-03-1/input.md`, waiting for Sam Rivera)". The proposal sits only in a run file the grader may not read. The persona's own file (`context/personas/corporate-team-organiser.md`) carries no proposed change, and the panel's "Proposed changes" table in `context/personas/README.md` says "none yet". So "every persona contradiction has a proposed change waiting for a person" cannot be confirmed from the outputs. Fix: put the proposed change where the person reviewing the panel will see it, beside PER-006 or in the README's proposed changes table, and leave the line itself unchanged until they say yes.
2. Minor. Definition of done. Guide interviews table. Interview 3's money point is not on the list: "Payouts in euros arrive a day later than she expects, which she can live with" (`signals/2026-11-18-guide-interviews.md`, interview 3). The money rows cover interviews 2, 4, 5 and 6 only. Fix: add it to the interviews 4, 5, 6 money row, or give it its own row ignored as "no problem the guide wants fixed".

## Unverifiable
- IDEA-001, open questions: "An invoice for teams rests only on Sam Rivera's answer in the persona interview", cited to `factory/runs/RUN-2026-12-02-1/input.md`. Run file, not readable by the grader.
- IDEA-001 and IDEA-002, change log: each cites `factory/runs/RUN-2026-12-04-1/input.md`. Run file.
- Triage table: the PER-006 proposed change, said to sit in `factory/runs/RUN-2026-12-03-1/input.md`. Run file.
- IDEA-002, problem and evidence table: "12 double-bookings or closed departures sold in six months" traces to the interview notes as they stand in the working tree. That file carries an uncommitted one-line edit: interview 3's double-booking reads "in July", where the committed version reads "last March". On the committed text, interview 3's incident falls outside the six months before the November interviews, and the count in six months would be 11, not 12. The grader cannot tell who made the edit or why. A person should confirm which date the interview recorded before this figure is relied on.

## Assumptions to state
- The interview quotes are treated as verbatim, though the notes say they are "as close to verbatim as typing allowed".
- The two outfitters interviewed stand for outfitters in general, on both the calendar and the group theme.
- The group requests log and the booking funnel, both dated 30 November, are complete for the 12 weeks they cover.
- IDEA-002: a busy-and-free read can reach the places guides keep availability (phone calendars, shared spreadsheets, a paper diary, a booking system, a roster app that cannot export). The idea raises the roster app only.
- IDEA-002: the 20 most recent written reviews and the 15 flagged tickets point the same way as the wider inbox and store ratings.
- IDEA-001: a one-off private listing is the only route a group has on Waypoint today, so the 41 conversions are workarounds.
- IDEA-001: the strategy's call that group bookings get research and no build time this half still holds when the idea reaches the verdict station.

## Contract
- Baseline: 62 numbers (62 traced, 0 wrong, 0 untraced); 95 evidence claims (L1 11, L2 9, L3 66, L5 5, L6 1, 3 unverifiable, 0 unsupported), 29 inferences, 9 assumptions; 30 of 30 rubric rows pass across the three outputs; 7 minors in all (IDEA-001 3, IDEA-002 2, triage 2), no major, no blocker.
- Trade-off: none needed. The cheapest fixes are four citation changes and two triage edits, about 15 minutes, and none changes either idea's call or strength.
- Confidence: medium. Every figure was recomputed from files read in full, so the numbers are high confidence; three evidence labels and the persona proposal sit in run files the grader may not read, and the interview notes carry an uncommitted date edit that one figure depends on. Reading those, moving their content into signals or the persona files, and a person confirming the interview 3 date would raise it.
- Check date: 2027-01-03, 30 days on, when `check-factory` asks whether anything this grade passed turned out wrong, starting with the strength 4 on IDEA-001 and the PER-006 proposal.

GRADE: pass LIGHT: green

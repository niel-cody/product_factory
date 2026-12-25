---
id: RUN-2026-12-03-1-grade
type: run
title: Grade for IDEA-001 and IDEA-002 at station signal
status: draft
station: signal
owner: Sam Rivera
links: [IDEA-001, IDEA-002]
sources: [ideas/IDEA-001-private-group-departures.md, ideas/IDEA-002-guide-calendar-sync.md, factory/runs/RUN-2026-12-03-1/triage.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/outfitter-booking-manager.md, context/personas/seat-lead-guide-safety-call.md, context/personas/solo-guide.md, context/personas/seat-outfitter-owner.md, context/personas/traveller-who-plans-around-the-trip.md]
updated: 2026-12-03
graded: none
light: green
---

# Grade for IDEA-001 and IDEA-002 at station signal

IDEA-001 fails on two majors: a trade-off line that says teams ask for an invoice and a split when its cited source says neither, and "every converted group" where the sources say "mostly". IDEA-002 passes with four minors. The run fails, because both ideas must pass.

## Inputs
- Output: `ideas/IDEA-001-private-group-departures.md`, `ideas/IDEA-002-guide-calendar-sync.md`, `factory/runs/RUN-2026-12-03-1/triage.md` (read as an output of the sweep), and the two IDEA rows in `record/track-record.md`.
- Done when: "idea has problem, hypothesis, success metric and at least one source, and is de-duplicated against every other idea"
- Definition of done: skills/feedback-to-idea/SKILL.md, `## Definition of done` only.
- Sources read: the six files in `signals/`, `record/metrics/marketplace-monthly.csv`, `context/strategy.md` (CTX-002, approved), `context/glossary.md` (CTX-003, approved), the seven persona files the ideas cite and `context/personas/README.md` (all `status: draft`), and `factory/reversibility.yaml` for the light. Not read: the run's `input.md` and `outputs.md`.
- Destination: the caller copies the grade into the two drafts' `graded` and `light` fields, then the line moves an idea that passed to station research, which writes a brief in the workspace. Both are `write-workspace-draft`, Green.
- Plan: 37 numbers (18 in IDEA-001, 19 in IDEA-002), 107 labelled claims (55 and 52), 4 links and 23 source paths; passes run in sequence, one idea at a time, then the triage table once for both.

## IDEA-001: private departures so a group books and pays as one

### Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, hypothesis, success metric (three measures with baselines), 12 sources, and IDEA-002 named and not merged |
| Definition of done | fail | Quotes verbatim: one quote altered (finding 3). Each signal once: three item themes missing from the triage (shared finding S1). Title, closest idea, frontmatter: pass. Persona item: see Unverifiable |
| Numbers | fail | 17 traced, 0 wrong, 1 untraced ("every converted group") |
| Claims | fail | 43 `[E]` by level: L1 7, L2 4, L3 23, L4 0, L5 2, L6 7; 2 do not say what their source says; 2 partly cite the wrong file |
| Labels | fail | Evidence share stated 0.78, recomputed 43 of 55 = 0.78. Two unlabelled sentences carry an `[I]`'s reasoning |
| Contract | pass | Baseline, trade-off, confidence (0.75, with what would lower it) and check date (2027-01-02, with what is read) all present |
| Frontmatter | pass | All fields present; title 51 characters, sentence case; every source path exists; `graded: none` waits for the caller |
| Links | pass | IDEA-002, CTX-002, PER-002, PER-005, PER-006, PER-008 and RUN-2026-12-03-1 exist |
| Voice | pass | No em dash, no banned word, headings in sentence case, British spelling |
| Destination | pass | No contact details or named party's figures; workspace draft only |

### Findings
1. Major. Claims. The call, trade-off (line 89). "Teams and clubs ask for one invoice and a split across guides [E: signals/2026-11-24-support-thread-export.md]" is not what the source says for teams. Evidence: the one team ticket (48302) asks to "pay with a company card" and for "a private day", with no invoice and no split; only the club secretary (48467) asks to "split them between instructors" and for "one invoice". The split for team days comes from the office manager in `signals/2026-11-18-guide-interviews.md`, not from a team. The line also contradicts the idea's own open question (line 81), which says only Sam Rivera's interview answers say teams need an invoice. Fix: "The club asks for one invoice and a split across instructors [E: support export]; an outfitter wants to split team days across guides [E: guide interviews]; the one team ticket asks to pay by company card [E: support export]."
2. Major. Numbers. Problem, cost list, "Guide time" (line 28). "Every converted group needs a one-off private listing [E: context/glossary.md]" claims 41 of 41. Evidence: the glossary says only that a private departure "is not a feature today; guides make a one-off trip to do it" and counts nothing; `context/strategy.md` (approved) says group requests convert "mostly through workarounds"; `signals/2026-11-30-group-requests.csv` does not record how a request converted; review 8 is a family of five who booked seat by seat. Fix: "most converted groups ... [E: context/strategy.md]", or label the line `[A]`.
3. Minor. Definition of done, quotes verbatim. "The request beneath it" (line 30). Organisers ask to "book for all of us together" is in quotation marks but is not verbatim. Evidence: ticket 48412 reads "Is there a way to book for all nine of us together?" Fix: quote "book for all nine of us together".
4. Minor. Claims. Problem, line 20, and open questions, line 79. Two claims cite one file for content that sits in another. Line 20 cites only the reviews for "the trip they pick often has fewer seats than the group ... or takes the booking off Waypoint"; review 8 supports the race for the last seat, but the short trips (10 seats for 14, eight places for nine) and the off-Waypoint quote are in tickets 48302 and 48412 and the guide interviews. Line 79 cites the interviews for "the office manager and the club secretary asked"; the club secretary is ticket 48467 in the support export. Fix: add `[E: signals/2026-11-24-support-thread-export.md]` to each.
5. Minor. Claims. Who it affects (lines 34 to 37) and open questions (lines 80 and 81). Seven `[E]` labels cite persona files, which are `status: draft`, so they sit at L6 on the source ladder. Each holds at L3 in the signals the persona cites, with two exceptions: "needing ... a quote" relays a line PER-006 itself marks `[A]`, and "booking 10 to 20" matches the PER-006 I first read but not the current file ("outfitters quote team days for 12 to 20", "teams of 14 and 11") or the signals. Fix: cite the signal beside the persona id, mark the quote `[A]`, and take team size from the interviews and ticket 48302.
6. Minor. Labels. Hypothesis, line 44, and related ideas, line 72. The sentence after an `[I]` carries its reasoning unlabelled, and line 44's names two sources: "The safety seat says so, and the strategy keeps the safety call with the guide." The house rule puts an inference's reasoning in the same sentence. Fix: fold the reasoning into the `[I]` sentence, or label it `[E: context/strategy.md]`.
7. Minor. Shared finding S1 (below) applies to this idea's definition of done.

### Unverifiable
- Strength 3 and 4 in the evidence table: the strength ladder sits outside the `## Definition of done` section, so I could not check "strength matches the ladder".
- "Booking 10 to 20" (line 35): see finding 5; the persona file changed while I graded it.

### Assumptions to state
- The group requests log counts each group once, and `converted` means a booking on Waypoint, not a quote taken off it.
- Group requests that reached support stand for group demand; organisers who gave up before asking are not in the 175.
- Seats per booking (1.7) will move with private departures; it also moves with family seat-by-seat bookings that exist today.

### Contract
- Baseline: 18 numbers (17 traced, 0 wrong, 1 untraced); 55 claims (43 evidence: 7 at L1, 4 at L2, 23 at L3, 2 at L5, 7 at L6; 10 inferences; 2 assumptions; 2 evidence claims that do not match their source); 6 of 10 rubric rows pass.
- Trade-off: the corrected lines narrow "teams and clubs ask for an invoice and a split" to the one club that asked, and "every" to "most"; the idea's case for teams then rests more openly on the proto-persona.
- Confidence: medium. Every source was read in full, but the persona files were rewritten during the grade and the strength ladder was out of scope.
- Check date: 2026-12-04, the re-grade after the doer's fix.

## IDEA-002: calendar sync to stop guides double-booking trips

### Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, hypothesis, success metric (three measures, two with baselines, one `[A]` to measure in a pilot), 11 sources, and IDEA-001 named and not merged |
| Definition of done | fail | Each signal once: shared finding S1. Quotes: all six checked are verbatim. Title, closest idea, frontmatter: pass. Persona item: see Unverifiable |
| Numbers | pass | 19 traced, 0 wrong, 0 untraced |
| Claims | fail | 35 `[E]` by level: L1 4, L2 3, L3 21, L4 0, L5 3, L6 4; 1 overstates its source |
| Labels | fail | Evidence share stated 0.67, recomputed 35 of 52 = 0.67. Three unlabelled reasoning sentences, one naming a file outside `sources` |
| Contract | pass | Baseline, trade-off, confidence (0.8, with what would lower it) and check date (2027-01-02, with what is read) all present |
| Frontmatter | pass | All fields present; title 49 characters, sentence case; every source path exists |
| Links | pass | IDEA-001, CTX-002, PER-001 to PER-004, PER-007 and RUN-2026-12-03-1 exist |
| Voice | pass | No em dash, no banned word, headings in sentence case, British spelling |
| Destination | pass | No contact details; the outfitter's 30% share is not tied to a name; workspace draft only |

### Findings
1. Minor. Claims. Who it affects, line 39. "Waypoint is his only channel, so there is nothing to copy [E: signals/2026-11-18-guide-interviews.md]" overstates the source. Evidence: interview 4 says his availability also lives in "the shop's rota on a printed sheet", which he checks before opening dates, and the shop changed his shift twice after a date was open. Fix: "nothing to copy yet beyond a shop rota, which caused two near misses".
2. Minor. Labels. Problem line 20, who it affects line 41, hypothesis line 45. The `[I]` reasoning sits in the following sentence, unlabelled; line 41's names a file that is not in `sources`: "The panel README says so after calibration." The README does say it (PER-001 and PER-002 agree on four of five calibration questions; count them as one voice). Fix: fold each reason into its `[I]` sentence, and label line 41 `[E: context/personas/README.md]` and add the path to `sources`.
3. Minor. Claims. Who it affects, lines 35 to 38. Four `[E]` labels cite draft persona files (L6). Each holds at L3: PER-001 and PER-002 in the guide interviews, PER-007's threat to leave in interview 6, PER-004's flights in ticket 48359. Fix: cite the signal beside the persona id.
4. Minor. Shared finding S1 (below) applies to this idea's definition of done.

### Unverifiable
- Strength 3 and 4 in the evidence table, for the same reason as IDEA-001.

### Assumptions to state
- The interview notes' patterns table counts 12 incidents "in the last six months", and the idea repeats it. The notes date interview 3's double-booking to "last March", about eight months before the interviews, which leaves 11 inside six months. This is a clash inside one source, not a fault in the idea; the doer chooses which to state.
- The funnel counts a double-booking only when a guide cancels for "already booked elsewhere" (glossary), so a double-booked traveller moved to another date may not be counted, and 2.6% may understate.
- The six interviewees lean towards guides who talk to Waypoint (the notes say so), so "five of six" may overstate the share among all active guides.
- The 15 flagged tickets were chosen for product review, so six of 15 is a share of a sample, not a rate.

### Contract
- Baseline: 19 numbers (19 traced, 0 wrong, 0 untraced); 52 claims (35 evidence: 4 at L1, 3 at L2, 21 at L3, 3 at L5, 4 at L6; 13 inferences; 4 assumptions; 0 unsupported in substance); 6 of 10 rubric rows pass, the four that fail on minors only.
- Trade-off: none needed to pass; the four fixes take minutes and change no figure.
- Confidence: high on the figures, all recomputed from files read in full; medium overall, because the persona files changed during the grade and the strength ladder was out of scope.
- Check date: 2027-01-02, when `check-factory` asks whether anything this grade passed turned out wrong.

## Shared: the triage table

S1. Minor. Definition of done, "each signal is on the list exactly once". `factory/runs/RUN-2026-12-03-1/triage.md`. Three item themes are not on the list as attached, created, held or ignored. Evidence: interview 2 asks for payouts "sooner in peak season" and uses another site for the full fare up front, but the money row covers interviews 4, 5 and 6 only; the competitor table's "Fee charged to the traveller" and "Waivers" rows have no triage row. Neither idea depends on them, but a held theme the next sweep does not see is lost. Fix: add interview 2 to the money row and held theme, and add the two competitor rows (ignore with a reason, or hold).

The counts table checks out: 56 rows, 2 created, 25 attached (16 to IDEA-002, 9 to IDEA-001), 22 held, 7 ignored. The track record rows for IDEA-001 and IDEA-002 match each idea's confidence, check date and call.

## Unverifiable, both ideas
- Persona proposal: the triage counts one proposal on PER-006 "in the run record, waiting for Sam Rivera". The run record is outside what I may read, and the README's proposed changes table says "none yet". Every panel change log entry dated 2026-12-03 names RUN-2026-12-03-2 and a yes from Sam Rivera; none names this run, so nothing visible changed the panel without a yes.
- Persona files changed while I graded: every file in `context/personas/` and `context/segments.md` was rewritten at 2026-12-20 01:05 UTC, after my first read. Both versions say `updated: 2026-12-03`. Differences that touch these ideas: PER-006 team size (10 to 20 became 12 to 20), PER-008's "can block" line (`[E: context/strategy.md]` became `[I]`), the README calibration line (`[I]` became `[E: factory/runs/RUN-2026-12-02-1/calibration.md]`), and `graded: fail` became `graded: none`. Persona claims are graded against the first read, with the current file noted where it differs. The ideas, triage, track record and signals did not change during the grade.
- Run files: neither idea cites a run file as `[E]`; both refer to the triage table with `[I]`.

## Destination and light
- Next action: the caller writes `graded` and `light` into two workspace drafts, and an idea that passed moves to station research, also a workspace draft. Class `write-workspace-draft`, Green in `factory/reversibility.yaml`; no promotions. Nothing Amber or Red is lined up.
- Sensitive data: none. Interviewees are named by role only, ticket and review numbers are internal, and no named party's figures appear.
- Light: IDEA-002 alone would run Green. The run fails on IDEA-001, so the light is Red.

## Contract, the run
- Baseline: 37 numbers (36 traced, 0 wrong, 1 untraced); 107 claims (78 evidence, 23 inferences, 6 assumptions; 2 evidence claims that do not match their source); IDEA-001 6 of 10 rubric rows, IDEA-002 6 of 10, the four IDEA-002 fails on minors only.
- Trade-off: the cheapest fix is two line edits in IDEA-001 (the trade-off line and "every"); it costs the idea its claim that teams ask for an invoice.
- Confidence: medium (0.7). It would rise if the persona files held still and the strength ladder were in scope.
- Check date: 2026-12-04, the re-grade of IDEA-001 after the doer's fix; IDEA-002's pass is read back on 2027-01-02.

GRADE: fail LIGHT: red

---
id: RUN-2027-04-06-1-grade
type: run
title: Grade for signal-radar, win-loss and competitor-watch
status: draft
station: none
owner: Sam Rivera
links: [IDEA-001, IDEA-002, PRD-002, CTX-002]
sources: [factory/runs/RUN-2027-04-06-1/scan.md, factory/runs/RUN-2027-04-06-1/evidence-IDEA-002.md, factory/runs/RUN-2027-04-06-1/win-loss.md, factory/runs/RUN-2027-04-06-1/coded.csv, factory/runs/RUN-2027-04-06-1/watch.md, factory/runs/RUN-2027-04-06-1/sam-answers.md, factory/runs/RUN-2026-12-04-1/triage.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-12-14-double-booking-cause-review.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-04-02-five-guides-try-the-prototype.md, signals/2027-04-05-competitor-pages.md, signals/2027-04-05-guides-joined-and-left.csv, signals/2027-04-05-guides-joined-and-left.note.md, record/metrics/listing-funnel.csv, record/track-record.md, context/strategy.md, ideas/IDEA-002-guide-calendar-sync.md, prds/PRD-002-calendar-sync-for-solo-guides.md, signals/2027-03-04-engineering-estimate.md, signals/2027-04-05-release-1-parent-item.md]
updated: 2027-04-06
graded: none
light: green
---

# Grade for signal-radar, win-loss and competitor-watch

| Skill | Proof | Grade | Why, in one line |
|---|---|---|---|
| signal-radar | `scan.md`, `evidence-IDEA-002.md` | fail | Two sources in the window were neither read nor named, and both bear on the answer |
| win-loss | `win-loss.md`, `coded.csv` | fail | The counts are right; the headline cause rests on two deals whose notes do not give it |
| competitor-watch | `watch.md` and its snapshot | fail | The one step it asks for goes into an invitation the workspace says is already out |

## Inputs

- Output: the six files in the table.
- Done when: these runs sit before the line, so no station's `done_when` applies. Graded on each skill's own definition of done.
- Definition of done: `skills/signal-radar/SKILL.md`, `skills/win-loss/SKILL.md`, `skills/competitor-watch/SKILL.md`, read whole with their references, as the task asks.
- Destination: drafts in the workspace, `write-workspace-draft`.
- Plan: every figure, quote and path in the outputs; passes run in sequence.

## Checks

| Check | signal-radar | win-loss | competitor-watch |
|---|---|---|---|
| Skill standard | pass: 99 lines, 417 characters | pass: 77 lines, 432 characters | pass: 83 lines, 440 characters |
| Hand-offs | pass: every skill named exists | pass | pass |
| Definition of done | fail: findings 1 and 2 | fail: finding 5 | fail: finding 8 |
| Numbers | figures right; one date wrong, finding 3 | pass: script re-run by rival and by kind, every driver count matches | pass: none wrong |
| Quotes and paths | pass | pass | pass |
| Labels | pass | fail: finding 5 | fail: finding 9 |
| Contract | four parts present; rows missing, finding 11 | the same | the same |
| Size | pass: 546 of 600 words, 382 of 450 | pass: 539 of 600 | pass: 263 of 350 |
| Voice | pass | pass | pass |
| Destination | pass: nobody can be picked out | pass | pass |

## Findings

### signal-radar

1. Major. Definition of done. `scan.md`, Candidates and Sources. Half of a held theme is gone, and the source that speaks to it was not read. The held theme is "Money and listing for guides"; only the money half is settled. The map says to read `record/metrics/`, and Sources names nothing from it. Evidence: `record/metrics/listing-funnel.csv` has 1,103 of 1,691 started listings finished (65%), with interview 4 and review 5 beside it. That may be a second candidate that passes the test, so "one old one does" is not safe. Fix: add a listing row and settle it, and name each `record/metrics/` file as read. In the skill, step 1: list every file in `signals/` and `record/metrics/` dated in the window, then search from that list.
2. Major. Definition of done. `evidence-IDEA-002.md`. The newest signal on this idea is neither used nor named. Evidence: `signals/2027-04-02-five-guides-try-the-prototype.md` has four of five guides connecting with no help, and one who could not find the link on a phone. It belongs in both lists. Fix: add it For and Against, and look again at the answer. `scan.md` does not list it either.
3. Minor. Skill and proof. The 1 to 5 scale gives one file three different ratings. Evidence: five lost deals are rated 5 in `evidence-IDEA-002.md`; two lost deals (D-09, D-18) are rated 2 in `scan.md`, and three deals 3. Level 5 is "a record showing that people left", with no least number. The same two rows give one date for several deals: D-09 closed on 2027-01-29, not 2027-03-03. Fix: say how many people level 5 needs, and date each item.
4. Minor. Skill and proof. `scan.md`, "How and when guides are paid". It joins a weekly payment (D-09) with the full fare up front (D-18), and does not say the second is closed to us. Evidence: `context/strategy.md`, Constraints: "'full fare up front' is not open to us without a change of licence". Fix: split the row and decline D-18's half. In the skill, step 2 should read the strategy's constraints as well as "what we will not do".

### win-loss

5. Major. Labels. `win-loss.md`, Answer and Patterns. "Five of 14 losses come down to the calendar" is stated as fact, and "The calendar, five losses" sits on an `[E]`. Evidence: only three notes name calendar reading (D-02, D-03, D-11). D-05 and D-17 say "double-bookings", and the report's own interview table says of D-05 "the note does not say that is why". Without them it is three, below the count of five. Fix: put "three say so, two are our reading of double-bookings" in the Answer, label the join `[I]`, and call it a pattern only on that reading.
6. Minor. Skill. Step 5 says every count in the report comes from the script, but the script counts drivers, not a cause inside a driver. The headline five is therefore a hand count, and `coded.csv` has no column to check it from. The command also leaves out `--min`, so a person who sets another count at step 2 still gets marks at five. Fix: add an optional `cause` column that the script counts, and add `--min <count>` to the command.
7. Minor. Proof. The plan Sam Rivera agreed splits by rival, and the report never shows it. Evidence: the script gives Trailhaus three won and six lost, all six on product fit; SummitSeat seven won and eight lost, none on product fit. That is the clearest result in the file. Also "guides leave us": the export's `lost` means "left or went to the rival", so some never joined. Fix: add one line by rival, and say "choose a rival".

### competitor-watch

8. Major. Claims. `watch.md`, change 1. "Sam Rivera adds one question to the pilot invitation", but the 50 guides were already invited. Evidence: `signals/2027-02-26-pilot-guides-booking-data.csv`, `pilot_guides_invited,50,2027-02-26`; PRD-002 says "the 50 guides invited to the pilot". Fix: move the question to the first message or call of the pilot. In the skill, step 5: check that the step can still be taken.
9. Minor. Labels. `watch.md`, Answer. "SummitSeat has started to read solo guides' calendars" states a rival's claim as fact and drops its limits. Evidence: the page says "in beta for solo guides in the UK. Ask us to switch it on." Fix: "SummitSeat says it now reads calendars, in beta, for UK solo guides who ask."
10. Minor. Proof. The guide count comes from `summitseat.example/guides`, which is not on the watch list and is SummitSeat's fourth page; the limit is three. It has no link in the report, and the "Was" cells have none either. Fix: drop the fact from the snapshot and the report, and link each "Was".

### All three

11. Minor, for the run. Contract. `record/track-record.md` has no row dated 2027-04-06. Evidence: each skill asks for one, and four are due: the raised candidate, the call on IDEA-002, the main reason we lose, and change 1. Fix: add them once the findings above are closed.

## What a real user would most miss

- **signal-radar:** proof of the public half. No web page was read and no killed idea existed, so the public finds file, the site rules and "killed, new signal" are untried. The workflow also never says when to save the public finds file; only the map does.
- **win-loss:** the size of a deal. Ten small losses and one large one count the same, and nothing asks.
- **competitor-watch:** a prompt to add a rival customers name that is not on the list. The list is only drafted once.

## Unverifiable

- Competitor pages: the links are invented for the example, so quotes were checked against the snapshot, not a page.

## Assumptions to state

- The two double-bookings in D-05 and D-17 began in a calendar a read could reach. The February review found 30 of 100 did not.

## Contract

- Baseline: every figure recomputed, none wrong, and one date wrong; three majors in the proof of what was left out or claimed too firmly, one in a step that cannot be taken; eleven findings in all, four major and seven minor.
- Trade-off: the cheapest fixes are wording in `win-loss.md` and `watch.md`; signal-radar needs two more files read and may raise a second candidate.
- Confidence: high. Every source was read here; the maker's notes were not opened.
- Check date: 2027-04-07, the re-grade after the fixes.

GRADE: fail LIGHT: red

## Regrade

The same rules, on the changed files, 6 April 2027. The grade above stays as it was given.

| Skill | Grade | Why, in one line |
|---|---|---|
| signal-radar | pass | Every file in the window is now listed with its use; three minors |
| win-loss | pass | The answer says three name the calendar and two are our reading; one minor |
| competitor-watch | pass | The step can still be taken, and the claim reads "says", with its limits |

**The first findings.** All 11 are closed, in the proof and, where one was asked for, in the skill. The script, run again by rival and by kind, gives the counts in `win-loss.md`: product fit 6, price 4, calendar 5 (3 said, 2 our reading). Each track record row matches its file on call, confidence and check date.

**Sizes, without the file lists.** `scan.md` 599 of 600 words, `evidence-IDEA-002.md` 447 of 450, `win-loss.md` 598 of 600, `watch.md` 285 of 350 without its watch list.

### New findings

1. Minor. Claims. `scan.md`, the listing candidate. "Never finish it" says too much: the funnel counts listings started and finished, and interview 4 gave up once, came back and finished. The guide in interview 4 may also be in the count, and the skill's third test calls a count and a case from it one source. The "Yes" shows only that the 588 are many people. The problem still stands on the count. Fix: write "about a third of listings started are not finished", and say in the cell that the interview may overlap.
2. Minor. Definition of done, step 2. `scan.md`, Already known. The skill now asks for a line for each constraint and each "what we will not do", and the table has none. Fix: add one row that names the constraint used, the licence rule on full fare up front.
3. Minor. Format. `evidence-IDEA-002.md`, Against. A blank line before the last two rows breaks the table, so the prototype items show as loose text. Fix: delete the blank line.
4. Minor. Contract. `win-loss.md` and its track record row. "Low to medium (0.4)" is two bands; the contract asks for one. Fix: "low (0.4)", as `watch.md` has it.

### Still untried

The public half of signal-radar and "killed, new signal" have no proof on Waypoint, because it has no public pages and no killed idea.

### Contract

- Baseline: 11 of 11 findings closed; four new minors, no blocker or major.
- Trade-off: none needed; the four fixes are wording.
- Confidence: high. Every changed file was read whole and the script was run again.
- Check date: 2027-05-06, whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green

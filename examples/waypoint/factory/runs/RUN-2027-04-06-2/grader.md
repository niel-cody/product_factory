---
id: RUN-2027-04-06-2-grade
type: run
title: Grade for the outfitter map, the release 1 epic and the pack
status: draft
station: none
owner: Sam Rivera
links: [DEC-064, REL-001-epic, REV-005, DEC-002, DEC-005, DEC-033, DEC-036, DEC-058, PRD-001, PRD-002]
sources: [decisions/DEC-064-outfitter-pilot-reads-the-company-feed.md, stories/REL-001-epic.md, ideas/REV-005-leadership-review-pack.md, factory/runs/RUN-2027-04-07-1/sam-answers.md, factory/runs/RUN-2027-04-06-2/map/map.md, factory/runs/RUN-2027-04-06-2/epic-after.md, factory/runs/RUN-2027-04-06-2/fit-check.md, factory/runs/RUN-2027-04-06-2/review-pack.md, signals/2027-04-05-release-1-parent-item.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-058-release-1-is-solo-guides-only.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-002-calendar-sync-for-solo-guides.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-03-04-engineering-estimate.md]
updated: 2027-04-07
graded: none
light: green
---

# Grade for the outfitter map, the release 1 epic and the pack

| Skill | Proof | Grade | Light |
|---|---|---|---|
| discovery-wayfinder | `map/`, six files | fail: three majors, two minors | red |
| groom-epic | `epic-after.md` | pass: five minors, three in the proof and two in the skill | amber |
| review-pack | `review-pack.md`, `fit-check.md` | fail: two majors, five minors | red |

## Inputs

- Output: the three proofs above, and each skill's SKILL.md and references, read as a tired product person in another industry.
- Done when: none. No skill here has a line entry.
- Definition of done: `skills/discovery-wayfinder/SKILL.md`, `skills/groom-epic/SKILL.md`, `skills/review-pack/SKILL.md`
- Sources read: the files the outputs cite, in full or at the cited part, and the decisions and spec the map should have found.
- Destination: the map stays in the workspace (Green). The epic goes to a tracker (Amber). A person presents the pack (Red).
- Plan: every figure, quote and link in the proofs. Word counts and the history comparison by script. Passes run in sequence.

## Checks

| Check | Wayfinder | Groom epic | Review pack |
|---|---|---|---|
| Definition of done | fail: findings 1 to 3 | pass, one item unverifiable | fail: finding 11 |
| Numbers | pass | pass | pass: every sum and date recomputes |
| Claims and quotes | pass, one quote unverifiable | pass | pass |
| Labels | pass | not applicable | minor: finding 14 |
| Contract | fail: finding 3 | not applicable, it makes no call | fail: findings 11 and 12 |
| Links | pass | pass | pass |
| Size | pass: map 224 words, questions 65 to 150 | pass: 233 words, title 52 characters | pass: front page 181, decisions 220 and 242 |
| Skill standard | pass | pass | pass |

The skills check, the voice check and the workspace check all pass. Every skill named in a hand-off exists. The epic's history matches the old title and text exactly.

## Findings: discovery-wayfinder

1. Major. Definition of done. `map/01-which-double-bookings.md`. The one question settled was already settled. Evidence: DEC-002-C1 says "Read busy and free times only, never seat counts", and DEC-003, which the map links to, quotes it. The skill's step 2 says to strike what `decisions/` already answers. Fix: move it to Decided so far with a link to DEC-002, and settle a question that is really open.
2. Major. Definition of done. `map/map.md`, `02-feed-per-guide.md`, `04-which-outfitters.md`. The map misses what PRD-001 already holds. Evidence: PRD-001 Q10 already asks question 2, with an owner and a date. PRD-001 and DEC-036 speak of "the two pilot outfitter accounts", and question 4 asks which outfitters join as if none were chosen. DEC-036 also bars outfitter accounts until a check on guides' qualifications can run, and the map never says so. Fix: list the held outfitter decisions, link Q10 and Q11, and reword question 4. In SKILL.md step 2, add: "Read the change tables in verdicts, and the open questions of any replaced spec."
3. Major. Contract. `map/01-which-double-bookings.md`. The answer ends "For `decision-log` to file", and the map links to the question file. Evidence: step 8 sends a product call to `decision-log` and links to that file. No decision file and no track-record row exists. Fix: file the call that replaces it under finding 1, or mark it not yet recorded.
4. Minor. Numbers. `map/map.md` and `01`. The session and Sam Rivera's answer are dated 7 April 2027, in a run dated 6 April. Fix: use one date, or put the second session in its own run.
5. Minor. Links. `map/map.md`. The map calls question 1 "Which double-bookings do we set out to stop first?" and its file asks "Do we set out to stop only taken times, or seat counts too?" Fix: use the file's words.

**What a user would most miss:** a date by which each open question must be settled. The map shows what waits on what, but not what is late.

## Findings: groom-epic

6. Minor. Definition of done. `epic-after.md`, the fourth outcome. "Their double-bookings" follows a line about guides still connected, so it reads as those guides only. Evidence: PRD-002's headline counts "all 50 pilot guides, connected or not". Fix: "Double-bookings across all 50, connected or not".
7. Minor. Links. `epic-after.md`, the 18 March decision. It names PRD-002 D11 with no link. The format asks for one on each line. Fix: link the PRD.
8. Minor. Definition of done. The run folder. The skill promises `before-after.md`; the proof is `epic-after.md`, with the old item in `signals/` and no other title choices shown. Fix: rename it and add the before text and the titles.
9. Minor. Skill, steps 5, 8 and 9. The skill says lost ticks and flagged children go in "the hand-back", but no step writes one. Neither the payout item under this epic nor the old spec still attached appears in the epic or the fit check. Fix: end step 9 with "Hand back the ticks removed, the flags and the questions for the owner", saved in `before-after.md`.
10. Minor. Skill, `references/epic-format.md`. `REL-<n>-epic` is not a listed suffix in `standards/artifact-frontmatter.md`, and `REL-1-epic` fails the workspace check, which wants three digits. Fix: write `REL-001-epic` and add the suffix to the standard.

**What a user would most miss:** a reply to the support lead, who asked "Which spec do I read?" The page answers it, but nobody is told to say so.

## Findings: review-pack

11. Major. Contract. `record/track-record.md`. Neither recommendation has a row. Evidence: the skill asks for one a recommendation, and no row names this run. Fix: add two rows.
12. Major. Contract. `review-pack.md`, decision 2. The room is told to "judge us on the pilot guides: 1.75 per 100 or lower" at 0.5 confidence. Evidence: PRD-002 puts its confidence in that figure at 0.4, and says six weeks bring about 21 double-bookings, "so a few cases can move the result". The skill says confidence never rises above that of a decision it rests on. Fix: 0.4, and add the 21 cases to the evidence.
13. Minor. Definition of done. `review-pack.md`, decision 1. If the room agrees to hold, the page does not say what the engineer does from 7 May. If nobody decides, the engineer takes the next job, so the two look the same. Fix: one line on what the engineer does under Hold.
14. Minor. Labels. `review-pack.md`, "Why this order". "An engineer comes free on 7 May" sets the order of the pack and has no source. Evidence: the 18 March price does say the build ends that day. Fix: add the source.
15. Minor. Definition of done. `review-pack.md`, Not in this pack. "The verdict is Not yet" lacks its date and confidence. Evidence: DEC-001 says low (0.35). Fix: add both.
16. Minor. Definition of done. `fit-check.md`. Step 2 asks for check dates that have passed. DEC-033 left Sam Rivera a decision for 2 March on the group test, still open in the track record, and it is not listed. Fix: add the row, marked as Sam Rivera's alone.
17. Minor. Skill, The map. It saves the pack in `decisions/` as a review. `standards/artifact-frontmatter.md` puts reviews in `designs/`, `tests/` or beside their subject, and discovery-wayfinder says `decisions/` holds only calls a person has made. The proof sits in the run folder, so it does not test the skill's own path. Tried there, the workspace check refuses `station: none` and a missing evidence share. Fix: settle one home, and give the frontmatter in the pack format.

**What a user would most miss:** what starts the morning after a yes, and who does it.

## Unverifiable

- Sam Rivera's quoted answer to question 1, and the owner's yes to the epic. The run folder holds `sam-answers.md`. I did not open it, because no output cites it and I was told to skip notes on how the run was made.
- Whether the epic's flags and title choices were handed back. If so, they are in a file I may not read.
- Who will be in the room on 8 April. The pack gives no source.

## Assumptions to state

- The pack assumes the engineer who builds release 1 is the one who would build for outfitters.
- The map assumes the held outfitter decisions survive PRD-001 being replaced. It lists part of this as fog.

## Contract

- Baseline: no wrong figure in the three proofs, no broken link, all sizes kept; five majors and twelve minors across proofs and skills.
- Trade-off: the cheapest fix is the map's, but it costs the example its settled question, so a new one has to be asked.
- Confidence: high on the majors, each read at its source. Medium on finding 9, which a file I may not read could answer.
- Check date: 2027-04-07, the re-grade after the fixes.

GRADE: fail LIGHT: red

## Regrade, 7 April 2027

Read: the filed map (`ideas/maps/outfitter-calendars/`), DEC-064, REL-001-epic, REV-005, `fit-check.md`, `before-after.md`, the changed skills, and Sam Rivera's answers in both runs, which I was now allowed to open.

| Skill | Filed as | Findings closed | Grade |
|---|---|---|---|
| discovery-wayfinder | the map and seven questions, DEC-064 | 1 to 5, all | pass, one new minor |
| groom-epic | REL-001-epic | 6 to 10, all | pass |
| review-pack | REV-005 | 11 to 17, all | pass |

- **Checked again.** Every figure, sum, date and link in the filed versions. The history still matches the old item exactly. Sizes: map 326 words, longest question 158, epic 240, front page 196, decisions 246 and 249.
- **Quotes.** Sam Rivera's answer on the feed, both yeses to the epic, the room on 8 April and the engineer's work under Hold all match the answers on file. This closes the three lines under Unverifiable.
- **Rows.** The two pack rows and the DEC-064 row match their files.

New findings:

18. Minor. Definition of done. The map and DEC-064. Sam Rivera said guides' own calendars come "once the adviser has said what an office may see". DEC-064's decision line says only "until that pilot has been read", and question 3 now asks about company feeds alone, so no question or fog line holds the adviser's part. Step 7 says a condition becomes a question or it is lost. Fix: add a fog line: "What an office may see of a guide's own calendar. Clearer once the adviser answers."
19. Minor. The run folder. `map/`, `epic-after.md` and `review-pack.md` still hold the versions that were graded first, seat-count question included, and nothing in them says so. Fix: one line at the top of each: "First draft, replaced by" and a link.

- Baseline: 17 of 17 findings closed; no blocker or major; two new minors.
- Trade-off: none needed.
- Confidence: high. Every fix was read in the filed file.
- Check date: 2027-05-07, whether anything passed here proved wrong.

The light is for the files as drafts in the workspace. Copying the epic to a tracker is Amber, and presenting the pack is Red: a person does it.

GRADE: pass LIGHT: green

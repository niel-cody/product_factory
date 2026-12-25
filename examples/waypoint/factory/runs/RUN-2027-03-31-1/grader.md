---
id: RUN-2027-03-31-1-grade
type: run
title: Grade for the product brain, 11 pages and 4 source notes
status: draft
station: none
owner: Sam Rivera
links: []
sources: [brain/index.md, brain/log.md, brain/README.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-12-14-double-booking-cause-review.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-26-pilot-guides-booking-data.csv]
updated: 2027-03-31
graded: none
light: green
---

# Grade for the product brain, 11 pages and 4 source notes

## Inputs
- Output: everything in `brain/`, and the three SKILL.md files, read as a tired product manager.
- Done when: none. These skills run at any station and have no line entry.
- Definition of done: `skills/wiki-ingest/SKILL.md`, `skills/wiki-query/SKILL.md`, `skills/wiki-lint/SKILL.md`
- Sources read: the four originals the brain cites, whole, and the pilot booking file the answer page names.
- Destination: stays in the workspace (`write-workspace-draft`, Green).
- Plan: all 76 sourced lines on all 11 pages, not only five; the 4 source notes; the lint tested on a throwaway copy. Passes run in sequence.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | not applicable | no station |
| Definition of done | pass | ingest and query met, with the minors below; for lint, see Unverifiable |
| Numbers | pass | on the pages, every figure traced and none wrong; the log's count of unread files is wrong for its date (finding 5) |
| Claims | pass | 76 lines checked; none contradicts its original; one says more than it (finding 4) |
| Labels | not applicable | brain pages carry no claim labels |
| Contract | not applicable | the three skills make no call |
| Frontmatter | pass | matches the brain's page format |
| Links | pass | the lint finds no fault |
| Voice | pass | the voice check passes |
| Destination | pass | no real detail names a person: names and places are left out, roles used |

The answer page: 55 and 57 of 100, 42 of 61, nine of 17, and 17 then 15 all match. The first sentence answers. It says what it does not hold, and the file it names for the pilot rate does hold it (43 double-bookings, 29 where a read reaches).

The lint, on a throwaway copy with `--today 2027-03-31`:

| Fault planted | Caught |
|---|---|
| Broken link, to a page and to a source | yes; `--fix` mended the one with a clear target and left the other |
| Page missing from the index | yes, and `--fix` put it back |
| Line with no source, plain or linking only to another page | yes |
| Orphan page | yes |
| Page summary changed, index line left as it was | no (finding 7) |

## Findings
1. Minor. Definition of done. `pages/where-availability-lives.md` and `pages/solo-guides.md`, summaries, and so the index. "For most guides" and "Most take bookings" drop the count. Evidence: 5 of 6, and three of four. The skill says keep "3 of 6 guides", not "guides". Fix: put the counts in both summaries and index lines.
2. Minor. Definition of done. `pages/summitseat.md` summary. "solo guides and small outfits in the UK and Ireland" is true but on no sourced line below, and the format says a summary holds nothing the lines do not. Fix: add it to the "Launched in 2025" line.
3. Minor. Claims. Answer page, outfitter line. It gives the share a read would miss (nine of 17) straight after the share it could catch for solo guides (42 of 61), so the two read as alike. They also count different things: a place, and a kind of seller. Fix: "eight of 17 cases in an outfitter's booking system could have been caught; the other nine were seat counts".
4. Minor. Claims. `pages/outfitters.md`, second line. "Freelance guides also keep their own calendars" speaks for all. Evidence: interview 6 says it of one office's 11. Fix: "At the larger one, each freelance guide also keeps...".
5. Minor. Numbers. `log.md`, "12 signals are not read yet" on 31 March. Evidence: one of the 12 is `signals/2027-04-02-five-guides-try-the-prototype.md`, dated two days later. Fix: 11.
6. Minor. Claims. `sources/2026-11-20-competitor-pricing.md`. "The three differ most on deposits and on when guides are paid": the original ranks no differences. Fix: "The three differ on".
7. Minor. `skills/wiki-lint`. Neither the script nor `checks.md` compares an index line with its page's summary, though the index must carry it whole and every question starts there. Fix: add the check, by script and by hand.
8. Minor. `skills/wiki-query/SKILL.md`, step 3. "Correct the page" is missing from "Alone" and from the Writes column, and wiki-lint makes the same rewording wait for a yes. Fix: propose the correction and wait.
9. Minor. `skills/wiki-ingest/SKILL.md`, step 1. It turns on whether the source "has not changed", but nothing says how to tell, and the note stores only the day it was read. Fix: say what to compare.
10. Minor. `skills/wiki-ingest/SKILL.md`, step 3. "Leave out what the brain already holds from a stronger source" fights step 5, "Add the new source to the old line", and "stronger" is not explained. Fix: leave it out of the plan, still add the source to the line.
11. Minor. The lint command, in `wiki-ingest` step 7 and `wiki-lint` step 2. "<wiki-lint folder>" is not a place a person knows, and run "from this skill's folder" a relative workspace path fails. Fix: one command from the workspace, with a real example path.

## Unverifiable
- `log.md`: the 11 index lines and 4 links repaired, and the plans it says are in the run's `input.md`. The grader may not open that file. The counts fit the pages.
- wiki-lint's meaning checks and report: the log shows the repairs, not whether all five kinds were looked for.

## Assumptions to state
- The tickets stand for all double-bookings. The source notes say unreported ones are missing; the answer page does not.
- "Could have caught" is a judgement on where the sale was held. The answer page says there is no test.

## Contract
- Baseline: 76 lines traced on 11 pages, none contradicting its original; one wrong count, in the log; 11 minors over 19 files, no more than three in any one.
- Trade-off: none needed.
- Confidence: high. I read all four originals whole. The wiki-lint report itself would settle what is unverifiable.
- Check date: 2027-04-30, whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green

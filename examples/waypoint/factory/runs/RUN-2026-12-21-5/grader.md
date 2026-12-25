---
id: RUN-2026-12-21-5-grade
type: run
title: Grade for REV-002 at station signal
status: draft
station: signal
owner: Sam Rivera
links: [REV-002]
sources: [ideas/REV-002-leadership-review-of-the-support-test.md, factory/runs/RUN-2026-12-21-5/seat-returns.md, factory/runs/RUN-2026-12-21-5/briefs/product.md, factory/runs/RUN-2026-12-21-5/answers/product.md, factory/runs/RUN-2026-12-21-5/answers/chief-executive.md, factory/runs/RUN-2026-12-21-5/answers/finance.md, factory/runs/RUN-2026-12-21-5/answers/engineering.md, factory/runs/RUN-2026-12-21-5/answers/customer-success-and-support.md, factory/runs/RUN-2026-12-21-5/answers/legal-and-risk.md, factory/runs/RUN-2026-12-21-5/answers/security-and-privacy.md, factory/runs/RUN-2026-12-21-5/answers/data.md, ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-30-group-requests.csv, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/product-brief.md, context/personas/README.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-21
graded: none
light: green
---

# Grade for REV-002 at station signal

The review fails on two majors. Its start gate, REV-002-C7, lets the test begin with DEC-001 unsigned, which three seats asked to forbid, and the review shows no clash for it. One figure check in the data findings names the wrong three weeks as the highest. Every seat's answer is carried whole and word for word, the verdict and confidence follow the skill's rules, and nothing Amber or Red is set to run without a person.

## Inputs
- Output: ideas/REV-002-leadership-review-of-the-support-test.md (5,308 words, one file). Line numbers below count from the first line of the file, frontmatter included.
- Done when: "idea has problem, hypothesis, success metric and at least one source, and is de-duplicated against every other idea" (`factory/line.yaml`, station signal). The review takes its subject's station, as review-format.md sets, so the clauses are read against the review: its question, the test it weighs, the measures it reads back, its sources, and that no other leadership review of REV-001 exists.
- Definition of done: skills/leadership-review/SKILL.md, with references/review-format.md and references/seat-picking.md for shape and method, and the eight seat files in councils/seats/ for each seat's "Says no when" lines.
- Sources read: every path in `sources` and every `[E: ...]` label, each in full; `factory/runs/RUN-2026-12-21-5/seat-returns.md`, every file in its `briefs/` and `answers/`; the `status` line of every file in `decisions/`; the REV-002 row of `record/track-record.md`; `factory/reversibility.yaml`; `.factory/config.yaml` for the owner. RUN-2026-12-21-4/grader.md opened for its layout only. No `input.md`, `outputs.md` or `audit.md` was opened, in this run folder or any other.
- Destination: the workspace. The next action is putting the review's questions to its owner, Sam Rivera, for a decision. That keeps the review a draft in the workspace and sends nothing outside it, so it is write-workspace-draft, Green. Running the test, changing support's replies and asking an outside adviser are a person's steps, and the review leaves each with Sam Rivera.
- Plan: about 60 figures; 59 labelled claims (23 evidence, 34 inference, 2 assumption); 52 "(seat returns)" pointers on 45 lines; 19 quoted passages; 34 ids and 11 source paths. Passes run in sequence by one reader, because no sub-agent tool was available to this grader. The workspace check run on examples/waypoint (pass), with `--unlabelled` on the review: 68 lines listed, each the question, a seat pointer, a ranked change, a next step or the line on how the seats ran.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem: the question on support's time (line 20). Hypothesis and measure: the named-yes test from REV-001, read back on 2027-03-02 (line 188). Sources: 11 paths, all present. De-duplicated: the only leadership review in the workspace; REV-001 is a behavioural read of the same idea, and line 24 says this review does not reopen DEC-001's Not yet |
| Definition of done | fail | Finding 1: two merged changes do not say what the seats that asked for them said, and one real difference is shown as no clash. Finding 4: the ranking order departs from the skill's. Every other item met: question and earlier decisions; core five and three conditional seats, Sales and Operations left out with reasons, cap of eight applied; judgement, labelled findings, changes, confidence and evidence type for every seat; status in-review, owner a person, track-record row present |
| Numbers | fail | About 60 figures: 59 traced, 1 wrong, 0 untraced (finding 2) |
| Claims | pass | Evidence labels by level: L1 3, L2 10, L3 8, L4 0, L5 0, L6 0, plus 2 on the subject's own text, checked against REV-001; unsupported 0. One `[I]` line overstated (finding 3). Every "(seat returns)" pointer checked against the eight answers |
| Labels | pass | Evidence share stated 0.39, recomputed 23 of 59 = 0.39. Every `[E]` path is in `sources` |
| Contract | pass | Baseline, trade-off, confidence (low, 0.35) and check date (2027-03-02) all present in the Confidence table |
| Frontmatter | pass | Every field present and valid; title 58 characters, sentence case; links and sources exist |
| Links | pass | REV-001, IDEA-001, DEC-001, DEC-002, DEC-010, DEC-001-C2, DEC-001-C7, DEC-002-C6, REV-001-C2 and REV-001-C4 exist; the eight seat-file links resolve |
| Voice | pass | No em dash, banned word or title case heading. One minor on dates in prose (finding 5) |
| Destination | pass | No contact details or a named party's figures; a family member's age is mentioned, not given. Nothing Amber or Red is set to run without a person |

## Findings
1. Major. Definition of done (each change once, with the seats that asked; every real clash shown). Ranked changes, REV-002-C7 (line 157) and REV-002-C2 (line 152). C7, the change the Summary (line 179) calls the one that matters most, lets the go or no-go pass on "DEC-001 signed, or Sam Rivera's written acceptance of the test's risks", and lists product, the chief executive and support as asking for it. Evidence: product's change 1 reads "No sign-off by 6 January, no start", and its "What would make you say no" is "DEC-001 still unsigned on 7 January"; the chief executive's change 1 reads "The test starts only if Sam Rivera signs DEC-001 by 6 January 2027", and its no is "DEC-001 is still unsigned on 6 January"; support's change 5 lists "DEC-001 signed" as required. Only legal and risk's change 7 offers "or records acceptance of this test's risks" (answers/, each seat). So C7 as written meets two core seats' stated no, and the difference between legal and risk's gate and the other three is shown in no clash row. Clash 4's Side A (line 141) still says "if DEC-001 is unsigned ... move the start", which C7 contradicts. Product's ask for "Sam Rivera's answer on the research slot" is also dropped from C7. C2 shows the same slip: it says a breach "pauses the test", where legal and risk (change 3) and support (change 4) asked to pause the named-yes arm, and clash 3 (line 140) leaves which arm pauses to the owner. Fix: C7 requires DEC-001 signed, as product, the chief executive and support ask, and names product's research-slot answer; add a clash row for legal and risk's "or written acceptance" against the other three, for the owner. C2 says "pauses the named-yes arm or the whole test, as Sam Rivera decides in clash 3".
2. Major. Numbers. Data findings, line 126. "6 of 38 to 14 of 49, are the lowest and highest of any three weeks taken together" is wrong on the high end. Evidence: summing every three of the 12 weekly rows in signals/2026-11-30-group-requests.csv, the lowest is 6 of 38 (16%, weeks of 28 September, 26 October and 9 November), as stated, but the highest is 13 of 44 (30%, weeks of 7 September, 5 October and 16 November), not 14 of 49 (29%). The seat's point and line 128 still hold. Fix: "6 of 38 is the lowest of any three weeks; the highest is 13 of 44 (30%)", or drop "and highest".
3. Minor. Claims. Clash 4, line 141. "a one-week slip ends the test on 24 February, so the last week's one question, sent seven days after the yes, goes out after the 2 March read [I]" overstates. Evidence: with a one-week slip the last week runs Thursday 18 to Wednesday 24 February 2027, so its questions go out from 25 February to 3 March; only yeses relayed on 23 or 24 February send a question on or after the read. The point that the last arm runs short holds. Fix: "the last week's questions go out as late as 3 March, so few can be answered before the 2 March read".
4. Minor. Definition of done (ranking). Line 175. "After those, changes rank by how many seats asked, then by what they rest on and what they cost." The skill's step 6 ranks "changes backed by evidence over inference over assumption, then by how many seats asked, then cheapest to make". Fix: rank C9 to C23 by what each rests on first, or say why the order departs from the skill.
5. Minor. Voice (house style, dates as `20 December 2026` in prose). Lines 25 ("signed by Sam Rivera on 2026-12-20", "read it by 2027-02-26") and 196 ("read back on 2027-03-02"). Elsewhere the prose writes dates in words, such as "17 February 2027". Fix: write these three in words; tables and the check date field may keep `YYYY-MM-DD`.

## Unverifiable
- How the seats ran (line 28): the review records the coordinating session's report that each seat read only its own brief. I can confirm each brief holds one seat file and no other seat's answer, and no answer refers to another seat's, but I cannot see how each seat was started. The review says so itself.
- Monthly commission (line 81): finance's "roughly £900 to £1,900 a month" is the seat's figure, pointed to the returns. By calendar months it recomputes to about £960 to £2,020 (41 groups at £64.80 to £136, over 12 weeks); the seat took 12 weeks as three months. "Under 1% of net revenue" holds either way (£2,020 of £232,661 is 0.87%). Not a finding.

## Assumptions to state
- The coordinating session's report that each seat ran on its brief alone is accurate.
- January and February group requests run near the autumn's 15 a week; the log ends on 29 November.
- Support's extra minutes per request can be sized from a timed sample before 7 January 2027, inside the strategy's freeze and the holidays.
- Waypoint has an adviser on consumer and data protection for the UK, Ireland, the Alps and Norway who can answer before 7 January (C3).
- The ticket system keeps a time for each request's arrival that support can copy into the record (C9).
- REV-001 stays as graded in RUN-2026-12-21-4; a later edit to its test would change what the seats weighed.

## Contract
- Baseline: about 60 figures (59 traced, 1 wrong, 0 untraced); 59 labelled claims (23 evidence: 3 at level 1, 10 at level 2, 8 at level 3, 2 on the subject's own text; 34 inference; 2 assumption; 0 unsupported); 52 seat pointers checked against the answers; all 16 briefs and answers found word for word in seat-returns.md under their own seat; 8 of 10 rubric rows pass.
- Trade-off: the cheapest fix rewrites C7 to require DEC-001 signed and adds one clash row for legal and risk's alternative, and corrects one figure on line 126. It costs the review a stricter start gate and gives Sam Rivera one more clash to decide.
- Confidence: high. Both majors rest on files read in full: the eight answers and the requests log, recomputed. It would fall to medium if the coordinating session's report on how the seats ran turned out wrong, because then agreement between seats would weigh less.
- Check date: 2026-12-22, the re-grade after the doer's fix.

GRADE: fail LIGHT: red

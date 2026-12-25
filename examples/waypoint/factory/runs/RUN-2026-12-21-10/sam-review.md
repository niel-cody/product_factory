---
id: RUN-2026-12-21-10-review
type: run
title: Sam Rivera's review of DEC-033's rework after the grade
status: draft
station: signal
owner: Sam Rivera
links: [DEC-033, RUN-2026-12-21-7-grade]
sources: [factory/runs/RUN-2026-12-21-10/sam-round-5.md, factory/runs/RUN-2026-12-21-10/pending-changes.md, factory/runs/RUN-2026-12-21-7/grader.md, factory/runs/RUN-2026-12-21-7/sam-review-4.md, factory/runs/RUN-2026-12-21-7/pending-changes.md, factory/runs/RUN-2026-12-21-7/impact.md, decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-010-guide-leaves-outfitter.md, decisions/DEC-014-departed-guide-departures-close.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, ideas/REV-001-group-booking-behavioural-read.md, ideas/REV-002-leadership-review-of-the-support-test.md, signals/2026-11-30-group-requests.csv]
updated: 2026-12-21
graded: none
light: amber
---

# Sam Rivera's review of DEC-033's rework after the grade

I read `sam-round-5.md`, P9a to P9h in full in `pending-changes.md`, the grade in `factory/runs/RUN-2026-12-21-7/grader.md`, and DEC-033 in full as it stands. I ran `git diff HEAD` on DEC-033: it holds the five hunks I checked in `sam-review-4.md` and nothing else, so DEC-033 is the text I said yes to. DEC-001, DEC-002, REV-001 and REV-002 show no change against HEAD. I checked by script that each of the six befores is in DEC-033 exactly once: P9a is line 125, P9b line 39, P9c the first two sentences of line 54, P9d line 38, P9e line 40 and P9f line 34; P9g's `sources` end and `evidence: 0.67`, and P9h's newest change log line, match too. I checked by script that each quote marked word for word matches its source exactly: DEC-001's change line (line 288) and its other change line (line 290), DEC-001-C2 (line 298), DEC-002-C6 (line 257) and REV-002-C13 (line 170). For P9c I read the status line of every file in `decisions/`, the `Decision status` line in DEC-001 and DEC-002, and DEC-020's status line, call 1 and call 28. For P9a I read the requests log: 12 weeks, from the week of 7 September to the week of 23 November, so to 29 November. I applied P9a to P9h to a scratch copy of DEC-033 and recounted the labels: 41 evidence, 19 inference and 2 assumption, so 41 of 62, which is 0.661, so 0.66. A yes covers only the text shown. A Change gives my own words, to be used exactly. Nothing here is applied.

## The items

| Item | What it changes | Sam Rivera's answer |
|---|---|---|
| P9a | Output contract, Check date: each request's requester type, where it ended and its kind tag, and January's group requests a week against the log's 12 weeks to 29 November (finding 2) | Yes. The before is line 125 exactly. The after names both things my Confidence cell moves on: the kind tag, in DEC-001-C2's own words, and January's requests against the autumn's. "The requests log's 12 weeks to 29 November" is true of the log: 12 weekly rows, the last the week of 23 November. 2027-03-02 and the rest of the line do not change. |
| P9b | Context: DEC-001's change line word for word (finding 3), and DEC-001's other change line word for word (sweep) | Yes. The before is line 39 exactly. Both quotes match DEC-001 lines 288 and 290 word for word, full stop included, and each is labelled to DEC-001. Calling the first "DEC-001's change line" keeps it the line my own words under The research slot mean. |
| P9c | Context, log reading: no decision file reversed; DEC-010 the one superseded; DEC-020's call 1 reversed and call 28 narrowed, both on PRD-001 (finding 4, and the sweep) | Yes. The before is the first two sentences of line 54 exactly, and the rest of line 54 stays. Every status line in `decisions/` reads held, draft, approved or superseded, and none reads reversed; DEC-010 is the one superseded, by DEC-014. DEC-020's status line reads "held, except call 1, superseded, and call 28, narrowed by PRD-001 D30"; call 1's row records my reversal, dated 2026-12-20, and "Superseded by Rule 1 as amended"; call 28's row is narrowed by PRD-001 D30. Both are on PRD-001, so the conclusion holds. |
| P9d | Context: DEC-001-C2 word for word, with its three tags (sweep) | Yes. The before is line 38 exactly, and the quote matches DEC-001-C2's text in line 298 word for word. |
| P9e | Context: DEC-002-C6 word for word (sweep) | Yes. The before is line 40 exactly, and the quote matches DEC-002-C6's text in line 257 word for word. |
| P9f | Context: REV-002-C13 word for word (sweep) | Yes. The before is line 34 exactly, and the quote matches REV-002-C13's text in line 170 word for word. My own words on C13 under What runs now stay as they are. |
| P9g | Frontmatter: `sources` adds DEC-020; `evidence` 0.67 becomes 0.66 | Yes. P9c cites DEC-020, so it belongs in `sources`. I recounted on the text with P9a to P9f made: 41 of 62, 0.661, so 0.66. My Change to P9h adds no label, so the count stands. |
| P9h | Change log: a new first line for the rework | Change. The line says the grade found "one major in that run's `impact.md`". It also found a minor there, finding 5, the three wrong line numbers, so the line undercounts what failed. It should also name the file my answers are in, as the line below it names `sam-review.md`. Use my words below. |

### P9h, DEC-033's change log line, whole

```
- 2026-12-21 (date applied): graded fail, red, in RUN-2026-12-21-7 (one major and one minor in that run's `impact.md`; three minors here); reworked in RUN-2026-12-21-10 on Sam Rivera's answers in `factory/runs/RUN-2026-12-21-10/sam-review.md`. The Check date now names each request's kind tag and January's requests a week; the Context quotes DEC-001's two change lines, DEC-001-C2, DEC-002-C6 and REV-002-C13 word for word; the log reading names DEC-020's call 1 as reversed and call 28 as narrowed. `decisions/DEC-020-prd-001-story-rulings.md` added to `sources`. Evidence share recounted: 41 of 62, 0.66. The call, the confidence and the check date's 2027-03-02 unchanged. Not graded.
```

## The two impact rows kept as the record of the day

I accept both, and want neither line changed.

- Row 10b, REV-001 line 25: "DEC-001, awaiting Sam Rivera's sign-off". It was true when the read was written, and it is the treatment row 10 gives REV-002 line 24, which I accepted. My P8c line for REV-001 already says the other lines of the review, above and below the pointer, stay as the review set them out on the day, and line 25 is above it.
- Row 11b, REV-002 line 53: "it rests on an unsigned decision". It is the product seat's verdict on the day, under Verdicts, and row 11 keeps the review's other lines on DEC-001 unsigned in the same way.

## Checked, nothing to answer

- My round 4 answers are in `factory/runs/RUN-2026-12-21-7/pending-changes.md` word for word, and P8c there is my line from `sam-review-4.md` exactly. I checked both by script.
- The call, the Decision, the Options, The choice, my quoted words, the Trade-off, the Confidence cell and the status line are outside every before, so they do not change, and DEC-033's track-record row stays as I wrote it.

## Noted, not answered here

- This is a yes to P9a to P9g and my words for P9h, made together. If any is made apart, the share is counted again on the text made, and P9h comes back to me naming only what was made.
- After this rework DEC-033 needs a fresh grade. P3, P4, P7 and P8 still wait for it.

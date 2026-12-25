---
id: RUN-2026-12-21-10-pending
type: run
title: DEC-033 fixes after the grade, shown before and after
status: draft
station: signal
owner: Sam Rivera
links: [DEC-033, RUN-2026-12-21-7-grade]
sources: [decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md, factory/runs/RUN-2026-12-21-7/grader.md, factory/runs/RUN-2026-12-21-7/sam-review-3.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-010-guide-leaves-outfitter.md, ideas/REV-002-leadership-review-of-the-support-test.md, signals/2026-11-30-group-requests.csv]
updated: 2026-12-21
graded: none
light: amber
---

# DEC-033 fixes after the grade, shown before and after

P9a to P9g and P9h, in Sam Rivera's words, were applied together on 21 December 2026, on Sam Rivera's answers in `factory/runs/RUN-2026-12-21-10/sam-review.md`. The answers are under Answers. Before that, nothing below was applied. Answer each item with yes, no or a change. A yes covers only the item as shown.

DEC-033 is a draft that decision-log owns, so a change to it is Green. Sam Rivera said yes to DEC-033 as it stands in `factory/runs/RUN-2026-12-21-7/sam-review-3.md`, so each change to that text is shown first. The grade in `factory/runs/RUN-2026-12-21-7/grader.md` found three minors in DEC-033 (findings 2, 3 and 4). P9a, P9b and P9c fix them. P9b's second line, P9c's DEC-020 call 28, and P9d to P9f come from a sweep of the whole file for the same faults: a Context line that sums up a source and drops the test it sets, and a log reading that misses a reversed or narrowed call. Each can be answered on its own. P9g and P9h follow from whatever is said yes to.

File: `decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`. Status: draft. Class: write-workspace-draft, Green, shown first because Sam Rivera approved the text. Owner skill: decision-log. P1 to P8 are in `factory/runs/RUN-2026-12-21-7/pending-changes.md`.

## P9a · Output contract, Check date (finding 2)

Before:
```
| Check date | 2027-03-02, with DEC-001's research read: the tagged outcomes by requester type, the checkout read, support minutes per request, and whether DEC-002-C6's review was read by 26 February 2027; then Sam Rivera decides whether the named-yes test runs after the peak |
```

After:
```
| Check date | 2027-03-02, with DEC-001's research read: each tagged request's requester type, where it ended, and its kind, "book the group as one" or "run the group for me", as DEC-001-C2 sets; January's group requests a week, against the requests log's 12 weeks to 29 November; the checkout read; support minutes per request; and whether DEC-002-C6's review was read by 26 February 2027; then Sam Rivera decides whether the named-yes test runs after the peak |
```

## P9b · Context, the line on DEC-001's change line (finding 3), and DEC-001's other change line (sweep)

Before:
```
- DEC-001's change line turns to a re-run of the verdict if a research brief shows by 2 March 2027 all three of its legs: tagging of at least 50 group requests, interviews with at least six guides, and the takings on one-off private listings. [E: decisions/DEC-001-private-group-departures-verdict.md]
```

After:
```
- DEC-001's change line, word for word: "Turns to a re-run of idea-to-verdict, with the brief as its research, if a research brief on IDEA-001 shows by 2027-03-02 all three of these: from tagging at least 50 group requests in the support inbox, at least half of the unconverted requests ended off Waypoint or with no booking; from interviewing at least six guides (three or more of them solo), at least four would list a private departure capped at their own limit, with no more than one refusing on safety grounds; and from the one-off private listings guides built in the 12 weeks to 29 November, median takings per guide-day at least equal to the median takings per guide-day on public departures over the same weeks, so a group day pays a guide no worse than a public one." [E: decisions/DEC-001-private-group-departures-verdict.md]
- DEC-001's other change line, word for word: "Turns to No if the same tagging shows fewer than a quarter of unconverted requests were lost off Waypoint, or if most guides interviewed would rather keep groups off Waypoint." [E: decisions/DEC-001-private-group-departures-verdict.md]
```

## P9c · Context, the log reading, its first two sentences (finding 4, and DEC-020 call 28 from the sweep)

Before:
```
Reading the log before this call, reversed and superseded first: no decision is reversed. The one superseded decision, DEC-010, is about a guide leaving an outfitter under calendar sync, so it does not touch this question. [I]
```

After:
```
Reading the log before this call, reversed and superseded first, from the status line of every file in `decisions/`: no decision file is reversed, and DEC-010, superseded by DEC-014, is the one decision file superseded. [I] DEC-010 is about a guide leaving an outfitter under calendar sync, so it does not touch this question. [I] Within DEC-020, call 1 was reversed on 20 December 2026 and is superseded by PRD-001 Rule 1 as amended, and call 28 is narrowed by PRD-001 D30. [E: decisions/DEC-020-prd-001-story-rulings.md] Both are calls on PRD-001, not on group bookings or support's time, so neither touches this question. [I]
```

## P9d · Context, the line on DEC-001-C2 (sweep)

Before:
```
- DEC-001-C2 starts the research with support tagging of group requests, and puts interviews after the tagging. [E: decisions/DEC-001-private-group-departures-verdict.md]
```

After:
```
- DEC-001-C2, word for word: "Start with support tagging of group requests: requester type (family, team, club), where each ended (Waypoint booking, another Waypoint departure, off Waypoint, lost), and "book the group as one" against "run the group for me" (allocation, rotas, invoices with statements), the second kind out of scope; interview only after the tagging" [E: decisions/DEC-001-private-group-departures-verdict.md]
```

## P9e · Context, the line on DEC-002-C6 (sweep)

Before:
```
- DEC-002-C6 asks the support lead to repeat the double-booking cause review on January 2027's tickets and read it by 26 February 2027. [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
```

After:
```
- DEC-002-C6, word for word: "Ask the support lead to repeat the cause review on the 100 most recent double-booking tickets opened in January 2027, with the 14 December method, and read it against the January reach line by 2027-02-26" [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
```

## P9f · Context, the line on REV-002-C13 (sweep)

Before:
```
- REV-002-C13 asks for an owner to read each checkout path, web and both apps, before 7 January. [E: ideas/REV-002-leadership-review-of-the-support-test.md]
```

After:
```
- REV-002-C13, word for word: "Name an owner for the read of each checkout path, web and both apps, and run it before 7 January; the 2 March read says whether "seats are booked individually" was true" [E: ideas/REV-002-leadership-review-of-the-support-test.md]
```

## P9g · Frontmatter, `sources` and `evidence`

Before: `sources` ends with `factory/runs/RUN-2026-12-21-7/sam-review-3.md]`; `evidence: 0.67`.

After, with P9a to P9f all made: `sources` ends with `factory/runs/RUN-2026-12-21-7/sam-review-3.md, decisions/DEC-020-prd-001-story-rulings.md]`, because P9c cites DEC-020; `evidence: 0.66`. The labels then count 41 evidence of 62, which is 0.661. If any item is declined, the share is counted again on the text made.

## P9h · Change log, a new first line (newest first)

Before: the first line is the 2026-12-21 line "Sam Rivera's yes to this record quoted word for word under Decision, ..."

After, added above it:
```
- 2026-12-21 (date applied): graded fail, red, in RUN-2026-12-21-7 (one major in that run's `impact.md`; three minors here); reworked in RUN-2026-12-21-10 on Sam Rivera's yes. The Check date now names each request's kind tag and January's requests a week; the Context quotes DEC-001's two change lines, DEC-001-C2, DEC-002-C6 and REV-002-C13 word for word; the log reading names DEC-020's call 1 as reversed and call 28 as narrowed. `decisions/DEC-020-prd-001-story-rulings.md` added to `sources`. Evidence share recounted: 41 of 62, 0.66. The call, the confidence and the check date's 2027-03-02 unchanged. Not graded.
```

If any item is declined, the line names only what was made.

## What does not change

- The call, the Decision, the Options, The choice, Sam Rivera's quoted words, the Trade-off and the Confidence cell.
- The status line: held, low (0.35), check date 2027-03-02. So DEC-033's row in `record/track-record.md` stays as Sam Rivera wrote it.

## Answers

Sam Rivera answered on 21 December 2026, in `factory/runs/RUN-2026-12-21-10/sam-review.md`. Word for word:

| Item | Sam Rivera's answer |
|---|---|
| P9a | "Yes. The before is line 125 exactly. The after names both things my Confidence cell moves on: the kind tag, in DEC-001-C2's own words, and January's requests against the autumn's. "The requests log's 12 weeks to 29 November" is true of the log: 12 weekly rows, the last the week of 23 November. 2027-03-02 and the rest of the line do not change." |
| P9b | "Yes. The before is line 39 exactly. Both quotes match DEC-001 lines 288 and 290 word for word, full stop included, and each is labelled to DEC-001. Calling the first "DEC-001's change line" keeps it the line my own words under The research slot mean." |
| P9c | "Yes. The before is the first two sentences of line 54 exactly, and the rest of line 54 stays. Every status line in `decisions/` reads held, draft, approved or superseded, and none reads reversed; DEC-010 is the one superseded, by DEC-014. DEC-020's status line reads "held, except call 1, superseded, and call 28, narrowed by PRD-001 D30"; call 1's row records my reversal, dated 2026-12-20, and "Superseded by Rule 1 as amended"; call 28's row is narrowed by PRD-001 D30. Both are on PRD-001, so the conclusion holds." |
| P9d | "Yes. The before is line 38 exactly, and the quote matches DEC-001-C2's text in line 298 word for word." |
| P9e | "Yes. The before is line 40 exactly, and the quote matches DEC-002-C6's text in line 257 word for word." |
| P9f | "Yes. The before is line 34 exactly, and the quote matches REV-002-C13's text in line 170 word for word. My own words on C13 under What runs now stay as they are." |
| P9g | "Yes. P9c cites DEC-020, so it belongs in `sources`. I recounted on the text with P9a to P9f made: 41 of 62, 0.661, so 0.66. My Change to P9h adds no label, so the count stands." |
| P9h | "Change. The line says the grade found "one major in that run's `impact.md`". It also found a minor there, finding 5, the three wrong line numbers, so the line undercounts what failed. It should also name the file my answers are in, as the line below it names `sam-review.md`. Use my words below." |

P9h in Sam Rivera's words, applied as the newest line of DEC-033's Change log:
```
- 2026-12-21 (date applied): graded fail, red, in RUN-2026-12-21-7 (one major and one minor in that run's `impact.md`; three minors here); reworked in RUN-2026-12-21-10 on Sam Rivera's answers in `factory/runs/RUN-2026-12-21-10/sam-review.md`. The Check date now names each request's kind tag and January's requests a week; the Context quotes DEC-001's two change lines, DEC-001-C2, DEC-002-C6 and REV-002-C13 word for word; the log reading names DEC-020's call 1 as reversed and call 28 as narrowed. `decisions/DEC-020-prd-001-story-rulings.md` added to `sources`. Evidence share recounted: 41 of 62, 0.66. The call, the confidence and the check date's 2027-03-02 unchanged. Not graded.
```

On impact rows 10b and 11b, Sam Rivera wrote:

> I accept both, and want neither line changed.
>
> - Row 10b, REV-001 line 25: "DEC-001, awaiting Sam Rivera's sign-off". It was true when the read was written, and it is the treatment row 10 gives REV-002 line 24, which I accepted. My P8c line for REV-001 already says the other lines of the review, above and below the pointer, stay as the review set them out on the day, and line 25 is above it.
> - Row 11b, REV-002 line 53: "it rests on an unsigned decision". It is the product seat's verdict on the day, under Verdicts, and row 11 keeps the review's other lines on DEC-001 unsigned in the same way.

Under "Noted, not answered here", Sam Rivera wrote:

> - This is a yes to P9a to P9g and my words for P9h, made together. If any is made apart, the share is counted again on the text made, and P9h comes back to me naming only what was made.
> - After this rework DEC-033 needs a fresh grade. P3, P4, P7 and P8 still wait for it.

## P10 · IDEA-001 links DEC-033 (impact row 4)

Impact row 4 said "adds DEC-033, with a change log line", but the line was never shown. So it is shown here before it is made.

File: `ideas/IDEA-001-private-group-departures.md`. Status: draft, graded pass. Class: write-workspace-draft, Green. Owner skill: feedback-to-idea. DEC-033 is now graded pass, so the link can be made once Sam Rivera says yes. Not applied.

### P10a · Frontmatter, `links`

Before:
```
links: [IDEA-002, CTX-002, DEC-001]
```

After:
```
links: [IDEA-002, CTX-002, DEC-001, DEC-033]
```

`updated` is already 2026-12-21; on a later day it becomes the date applied.

### P10b · Change log, a new last line

Before: the last line of the Change log section is:
```
- 2026-12-21: the 2026-12-10 line moved from the end of the Verdict section into this Change log, in date order, in RUN-2026-12-21-7 (decision-log), at Sam Rivera's request. Its words did not change. No claim or label changed.
```

After, added below it:
```
- 2026-12-21 (date applied): DEC-033 added to `links`, in RUN-2026-12-21-10 (decision-log). DEC-033 holds Sam Rivera's call on REV-002, the leadership review of the support test for this idea: REV-001's named-yes test does not run from 7 January 2027, and DEC-001's research slot starts with DEC-001-C2's tagging. Nothing above the Verdict section changed. No claim or label changed.
```

### P10 answers

| Item | Sam Rivera's answer |
|---|---|
| P10a | |
| P10b | |

P10a and P10b applied together on 21 December 2026: P10a as shown, P10b in Sam Rivera's replacement words from `sam-review-2.md`, with "(date applied)" set to 2026-12-21.

## P11 · DEC-033 records its grade

Sam Rivera asked to see this line before it is added. File: `decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`, a draft decision-log owns. Class: write-workspace-draft, Green. Not applied.

Before: the Change log opens (newest first) with the line beginning "- 2026-12-21 (date applied): graded fail, red, in RUN-2026-12-21-7" and ending "Not graded."; that line stays as written, since it was true when written.

After, a new first line above it:
```
- 2026-12-21: graded pass, amber, in RUN-2026-12-21-10 (`factory/runs/RUN-2026-12-21-10/grader.md`): no blocker or major; two minors, both in RUN-2026-12-21-7's `impact.md` search notes, fixed there. Amber because P3 and P4 change approved files. DEC-033 then added to the `links` of DEC-001 (P3), DEC-002 (P4), REV-002 (P7), REV-001 (P8) and IDEA-001 (P10), each on Sam Rivera's yes. Nothing in this file changed but this line and the frontmatter's grade. No claim or label changed.
```

| Item | Sam Rivera's answer |
|---|---|
| P11 | |

P11 applied on 21 December 2026 in Sam Rivera's replacement words from `sam-review-2.md`. Sam Rivera accepted P10 as applied, without "(date applied)", and asked that a change to Sam Rivera's words come back first next time.

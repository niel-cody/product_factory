---
id: RUN-2026-12-21-7-review-2
type: run
title: Sam Rivera's second review of DEC-033 and its pending changes
status: draft
station: signal
owner: Sam Rivera
links: [DEC-033, DEC-001, DEC-002, IDEA-001, REV-001, REV-002]
sources: [factory/runs/RUN-2026-12-21-7/sam-round-2.md, factory/runs/RUN-2026-12-21-7/sam-review.md, factory/runs/RUN-2026-12-21-7/sam-answers.md, decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md, factory/runs/RUN-2026-12-21-7/pending-changes.md, factory/runs/RUN-2026-12-21-7/impact.md, factory/runs/RUN-2026-12-21-7/audit.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, ideas/IDEA-001-private-group-departures.md, ideas/REV-001-group-booking-behavioural-read.md, ideas/REV-002-leadership-review-of-the-support-test.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-group-requests.csv, context/strategy.md, context/personas/README.md, record/track-record.md]
updated: 2026-12-21
graded: none
light: amber
---

# Sam Rivera's second review of DEC-033 and its pending changes

I read `sam-round-2.md`, then DEC-033 in full, P3, P4 and P5 in `pending-changes.md`, and impact rows 14 and 14b in `impact.md`. I diffed DEC-033 against the version I reviewed, so I know which lines are new. I checked every quote of my words in DEC-033 by script: the blockquotes and table quotes from `sam-answers.md` and the two new blockquotes from `sam-review.md` are word for word, and the Confidence cell is my cell exactly. I checked the new context line against DEC-001's sign-off block, and the log reading against the frontmatter status of every file in `decisions/`. I spot-checked the unchanged context lines again against the support export, the requests log, the strategy, the personas README, REV-001's Summary, REV-002 and DEC-002-C6. I recounted the labels: 38 evidence, 17 inference and 2 assumption, so 38 of 57, which is 0.67. I compared P3b, row 14's pointer and P5's moved line with my words and with IDEA-001 by script. I checked P4's before against DEC-002 and row 14's lines against REV-001 lines 160 and 161. Then I ran `git diff HEAD~1` on DEC-001 and IDEA-001 and read each hunk against P1a to P1e and P2a and P2b. A yes covers only the text shown. A Change gives my own words, to be used exactly. Nothing here is applied.

## The items

| Item | What it changes | Sam Rivera's answer |
|---|---|---|
| DEC-033 | The whole file, reworked on my Change | Change. The quotes, the Confidence cell, the context line on DEC-001's sign-off, the log reading's "directs how DEC-001's research slot is spent", the status line and the evidence share are right. Three things are not. First, the Decision's new line says I "answered this record's two open questions", but the Open questions section is gone, so a reader cannot tell which two. Second, The choice opens "Sam Rivera's answers, word for word, from `factory/runs/RUN-2026-12-21-7/sam-answers.md`", but my two new answers come from `sam-review.md`, and neither lead-in says so. A reader who checks will look in the wrong file. Third, the new change log line does not say that `sam-review.md` was added to `sources` or that the share moved from 0.65 to 0.67. Use my words below for all four lines. Then show me the whole file once more. |
| P3 | DEC-001: DEC-033 added to `links`, and its change log line | Yes. P3a as shown. P3b is my words exactly. |
| Impact row 14 | The pointer to DEC-033 in REV-001's Next step, after line 161 | Change. The pointer is my words exactly, and line 161 is quoted right. But the row says "with a change log line" and does not show it. Decision-log shows a draft's change and its change log line before it is made. Use my words below for the change log line. |
| Impact row 14b | REV-001 line 160, covered by row 14's pointer | Yes. Line 160 is quoted right, and the pointer answers both of its halves. |
| P4 | DEC-002: DEC-033 added to `links`, `updated`, and a change log line | Yes. The before matches DEC-002. The line agrees with my answers: DEC-002-C6 keeps first call, and the test starts no earlier than that review is read. |
| P5 | IDEA-001's 2026-12-10 change log line moves into the Change log, in date order | Yes. The moved line is word for word, its place after the 2026-12-09 line is right, and the line for the move says its words did not change. |

### DEC-033, the Decision, the last sentence of the second paragraph

Replace "Sam Rivera answered this record's two open questions in that review." with:

```
In that review Sam Rivera also answered the two questions this record first left open: whether a leg of DEC-001's change line met after 2 March 2027 still counts, and whose written acceptance clash 7 needs. Both answers are quoted below, under The research slot and after the clash rulings.
```

### DEC-033, The research slot, the lead-in to my answer on a late leg

```
Asked whether a leg of DEC-001's change line met after 2 March 2027 still counts, Sam Rivera answered in `factory/runs/RUN-2026-12-21-7/sam-review.md`:
```

### DEC-033, after the clash rulings, the second sentence of the lead-in on clash 7

Replace "Asked whose written acceptance that is, Sam Rivera answered:" with:

```
Asked whose written acceptance that is, Sam Rivera answered in `factory/runs/RUN-2026-12-21-7/sam-review.md`:
```

### DEC-033, the change log line for this rework, whole

```
- 2026-12-21: reworked in RUN-2026-12-21-7 on Sam Rivera's Change in `factory/runs/RUN-2026-12-21-7/sam-review.md`. The Confidence cell is now Sam Rivera's words: it names DEC-001 and DEC-002 and gives movers the tagging can read. Sam Rivera's answers to the two open questions are recorded under The research slot and after the clash rulings, so the Open questions section is gone and the status line no longer reads open. DEC-001's signing, applied the same day on Sam Rivera's yes, now shows in the Decision, the context line on DEC-001's sign-off and the log reading. `sam-review.md` added to `sources`. Evidence share recounted: 38 of 57, 0.67. Not graded. Waiting for Sam Rivera's yes on the whole file.
```

### Impact row 14, REV-001's change log line for the pointer

```
- 2026-12-21 (date applied): a pointer to DEC-033 added under Next step, after the line on who runs the test, in RUN-2026-12-21-7 (decision-log), in Sam Rivera's words. The lines above it stay as written, as the review recommended them on the day. No claim or label changed.
```

## The changes applied since my review

They match what I said yes to. The diff of DEC-001 holds P1a to P1e and nothing else. Status is approved and light amber. `updated` was already 2026-12-21, so it shows no change. The sign-off block reads held, signed by me on 2026-12-21, with no overrule. My answer sits under the block, before Rounds, word for word. The first open question ends with the pointer as shown, and the signing line is the last change log line. The diff of IDEA-001 holds P2a and P2b and nothing else, each as shown. The "(date of signing)" markers became 2026-12-21 and were left out, as `pending-changes.md` said they would be.

One change in the same commit was applied without being shown to me. DEC-033's row in `record/track-record.md` had words added to its note. It is logged in `audit.md`, row 24, but `sam-round-2.md` does not list it. The added words also undersell the change. They say "the confidence's reason reworded", but my Change replaced the movers too, not only the reason. Show me that row's note as a before and after.

## Noted, not answered here

- Impact row 7 says REV-002's pointer comes "with a change log line". I said yes to the pointer's words in `sam-review.md`. I have not seen its change log line, so my yes does not cover it. Show it to me before it is made.
- Impact row 23 places IDEA-001's 2026-12-10 line at line 109. Since P2b added a line to the Change log, it is line 110. Row 5's "Line 106" is now line 107 for the same reason.
- Once I say yes to DEC-033, decision-log asks for that yes to be quoted in the file.

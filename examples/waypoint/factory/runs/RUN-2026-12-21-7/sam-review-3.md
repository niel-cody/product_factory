---
id: RUN-2026-12-21-7-review-3
type: run
title: Sam Rivera's third review of DEC-033 and its pending changes
status: draft
station: signal
owner: Sam Rivera
links: [DEC-033, REV-001, REV-002]
sources: [factory/runs/RUN-2026-12-21-7/sam-round-3.md, factory/runs/RUN-2026-12-21-7/sam-review-2.md, factory/runs/RUN-2026-12-21-7/sam-review.md, decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md, factory/runs/RUN-2026-12-21-7/pending-changes.md, factory/runs/RUN-2026-12-21-7/impact.md, factory/runs/RUN-2026-12-21-7/audit.md, ideas/REV-001-group-booking-behavioural-read.md, ideas/REV-002-leadership-review-of-the-support-test.md, ideas/IDEA-001-private-group-departures.md, record/track-record.md]
updated: 2026-12-21
graded: none
light: amber
---

# Sam Rivera's third review of DEC-033 and its pending changes

I read `sam-round-3.md`, then DEC-033 in full, impact row 14 in `impact.md`, and P6 and P7 in `pending-changes.md`. I ran `git diff HEAD` on DEC-033. It shows four hunks: the Decision's last sentence, the two lead-ins and the rework's change log line. Nothing else changed since my last look, frontmatter included. I checked by script that my four lines from `sam-review-2.md` are in DEC-033 word for word. I recounted the labels: 38 evidence, 17 inference and 2 assumption, so 38 of 57, which is 0.67. I checked that `sources` holds `sam-review.md`. I compared row 14's pointer and change log line with my words by script, and its quote of line 161 with REV-001. I checked P6a against the track record in the commit before round 2, and P6b against the track record as it stands. I checked P7a against row 7 as I said yes to it in round 1, P7b's before against REV-002's last change log line, and P7c's before against REV-002's `links`. I checked the new line numbers in rows 5 and 23 against IDEA-001. A yes covers only the text shown. A Change gives my own words, to be used exactly. Nothing here is applied.

## The items

| Item | What it changes | Sam Rivera's answer |
|---|---|---|
| DEC-033 | The whole file, with my four lines from `sam-review-2.md` | Yes. My four lines are in word for word. The diff holds those four lines and nothing else. The Decision now names both questions and says where each answer sits, and both answers are there. Both lead-ins name `sam-review.md`. `sources` holds `sam-review.md`, and the share is 0.67 as the frontmatter says. My quotable yes is below. |
| Impact row 14 | The pointer to DEC-033 in REV-001's Next step, after line 161, and its change log line | Yes. The pointer is my words from `sam-review.md` exactly. The change log line is my words from `sam-review-2.md` exactly. Line 161 is quoted right. This yes covers the pointer and that change log line only, not row 13. |
| P6 | DEC-033's track-record note | Change. P6a matches the note before round 2, and P6b matches the note as it stands. P6c says the movers are "read from DEC-001-C2's tags". One mover is not a tag: January's requests running well above the autumn's is a count. Use my words below. They match DEC-033's change log line, which says the movers are ones the tagging can read. The call, 0.35 and the check date stay as called. |
| P7 | REV-002: the pointer, its change log line and DEC-033 in `links` | Change. P7a: yes. The pointer is the words I said yes to, with only the "- " added. P7c: yes. The before matches REV-002's `links`. P7b is not right, for three reasons. First, P7c is made with it, so the line must say DEC-033 was added to `links`, as P3b and P4b do. Second, "The lines above it stay as written" leaves out the lines below the pointer. The line the call overtakes most, the go or no-go on Wednesday 6 January 2027, sits below it, and so do the Questions for Sam Rivera. Third, "the line on Sam Rivera's decision" can be read as the pointer itself. Use my words below for P7b. |

### P6, DEC-033's track-record row, whole

```
| 2026-12-21 | decision-log | DEC-033 | No named-yes support test from 7 January 2027: tag today's group replies and read each checkout path now; Sam Rivera decides at the 2 March 2027 read whether the test runs after the peak, starting no earlier than the reading of DEC-002-C6's review | 0.35 | 2027-03-02 | open | RUN-2026-12-21-7; Sam Rivera's answers to REV-002; capped at DEC-001's 0.35; two open questions for Sam Rivera; not graded; both questions answered by Sam Rivera in RUN-2026-12-21-7's sam-review.md; the Confidence cell replaced with Sam Rivera's words from the same file, its reason now naming DEC-001 and DEC-002 and its movers now ones the tagging can read; the call, 0.35 and the check date unchanged |
```

### P7b, REV-002's change log line

```
- 2026-12-21 (date applied): DEC-033 added to `links`, and a pointer to DEC-033 added under Next step, after the line saying Sam Rivera decides whether support's time goes to the test, in RUN-2026-12-21-7 (decision-log), in Sam Rivera's words. The other Next step lines and the Questions for Sam Rivera stay as written, as the review set them out on the day. No claim or label changed.
```

## My yes to DEC-033, to be quoted

```
Yes to DEC-033 as it stands on 21 December 2026: it records my call on REV-002 in my words, and I hold it at low confidence (0.35) until the 2 March 2027 read.
```

## Noted, not answered here

- My yes covers DEC-033 as it stands today. The line that quotes my yes, and its change log line, are new text. I will read them once they are made.
- Impact row 13 adds DEC-033 to REV-001's `links`, but no change log line covers it. Row 14's change log line names only the pointer. If row 13 is made with row 14, show me the change log line that covers both before it is made.
- The fixes in rows 5 and 23 are right. IDEA-001 line 107 is the Verdict's call line, and line 110 is the 2026-12-10 line.

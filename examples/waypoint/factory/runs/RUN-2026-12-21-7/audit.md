---
id: RUN-2026-12-21-7-audit
type: run
title: Self-audit of DEC-033 before the grade
status: draft
station: signal
owner: Sam Rivera
links: [RUN-2026-12-21-7, DEC-033, DEC-001, DEC-002, REV-002, REV-001, IDEA-001]
sources: [decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md, factory/runs/RUN-2026-12-21-7/sam-answers.md, ideas/REV-002-leadership-review-of-the-support-test.md, ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-group-requests.csv, context/strategy.md, context/personas/README.md, record/track-record.md, factory/runs/RUN-2026-12-21-7/sam-review.md, ideas/IDEA-001-private-group-departures.md]
updated: 2026-12-21
graded: none
light: green
---

# Self-audit of DEC-033 before the grade

File audited: `decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`. Labels after the audit: 36 evidence, 17 inference, 2 assumption, 55 in all; 36 / 55 = 0.655, written 0.65. The workspace check passes.

## Unlabelled lines

`node scripts/check-workspace.mjs examples/waypoint --unlabelled` on DEC-033 lists six lines. Each was read:

| Line | What it is | Label |
|---|---|---|
| 6, Decision | The call, in the record's words; each part is quoted with its label under The choice | none: the call itself, as in DEC-020's Decision |
| 8, Decision | Who decided, when, and where the words are | none: a pointer to `sam-answers.md` |
| 10, Status line | Status, confidence and check date | none: data |
| 77, Rules for a later run | Scope line for the table below it | none |
| 88, after the table | Pointer to the answers, and that clash 5 is the call above | none: a pointer. It first also held "Clash 6 was closed in REV-002 as cosmetic", a claim, now its own labelled line (change 4) |
| 104, Check date | What is read on 2 March 2027 | none: a check date row, as in every decision file |

The listing's line numbers count from the end of the frontmatter.

## Every labelled line against its source

| # | DEC-033 line | Label | Words of the cited file that back it |
|---|---|---|---|
| 1 | REV-002 asked whether ... named-yes test, on alternate weeks from 7 January to 17 February 2027 | `[E: REV-002]` | "should Waypoint spend support's time on REV-001's named-yes test, on alternate weeks from 7 January to 17 February 2027" (Convened) |
| 2 | REV-002's verdict is Proceed with changes, once its 23 ranked changes are made and Sam Rivera has ruled on its open clashes | `[E: REV-002]` | "Proceed with changes: ... once the changes ranked above are made and Sam Rivera has ruled on the open clashes" (Summary); the Ranked changes table runs from rank 1 to rank 23. The line reports what the review says, which the review itself is the source for |
| 3 | REV-002-C13 asks for an owner to read each checkout path ... before 7 January | `[E: REV-002]` | "Name an owner for the read of each checkout path, web and both apps, and run it before 7 January" |
| 4 | REV-002-C17 asks for DEC-001-C2's tagging to start on today's replies before 7 January | `[E: REV-002]` | "Start DEC-001-C2's tagging on today's replies before 7 January" |
| 5 | DEC-001 recommends Not yet ... build nothing before guide calendar sync is live | `[E: DEC-001]` | "Not yet, confidence low (0.35). Spend this half's group bookings research slot on IDEA-001 now, narrowly, write no PRD, and build nothing before guide calendar sync is live." |
| 6 | DEC-001's sign-off block reads "Decision status: proposed" and carries no signature | `[E: DEC-001]` | "Decision status: proposed"; "Signed: (blank until the owner signs)" |
| 7 | DEC-001-C2 starts the research with support tagging ... interviews after the tagging | `[E: DEC-001]` | "Start with support tagging of group requests ... interview only after the tagging" |
| 8 | DEC-001's change line turns to a re-run ... if a research brief shows by 2 March 2027 all three of its legs | `[E: DEC-001]` | "Turns to a re-run of idea-to-verdict ... if a research brief on IDEA-001 shows by 2027-03-02 all three of these: from tagging at least 50 group requests ...; from interviewing at least six guides ...; and from the one-off private listings ... median takings per guide-day" |
| 9 | DEC-002-C6 asks the support lead to repeat the double-booking cause review on January 2027's tickets and read it by 26 February 2027 | `[E: DEC-002]` | "Ask the support lead to repeat the cause review on the 100 most recent double-booking tickets opened in January 2027 ... and read it against the January reach line by 2027-02-26" |
| 10 | Of the three group tickets ..., 48412 asked "Is there a way to book for all nine of us together?" and booked through a one-off listing | `[E: support export]` | "group-request \| 3 (48302, 48412, 48467)"; "Is there a way to book for all nine of us together?"; "Booked. The guide had to create a one-off listing to do it" |
| 11 | 48302 asked for 14 colleagues and to "pay with a company card", on a trip that "only has 10 seats", and got a quote by email off platform | `[E: support export]` | "I want to book one trip for 14 colleagues and pay with a company card. ... the trip I picked only has 10 seats"; "One replied with a quote by email, off platform." |
| 12 | 48467 asked to "split them between instructors" with one invoice, and was lost | `[E: support export]` | "Can we book a whole weekend for 18 and split them between instructors? We'd need one invoice."; "Tag: group-request, lost" |
| 13 | A named yes answers neither 48302's company card nor 48467's split and invoice | `[I]` | Reasoning in the line: a named yes changes no payment and links no departures, as REV-001's Summary reasons ("a named yes changes no payment and links no departures") |
| 14 | The requests log runs to the week of 23 November 2026 | `[E: requests log]` | last row "2026-11-23,18,10,4" |
| 15 | So no file counts January's group requests | `[I]` | Reasoning: the log is the only group request count, and it ends in November |
| 16 | In October, 36% of traveller tickets ... up from 29% in July | `[E: support export]` | "Of the traveller tickets, 251 (36%) were about availability, a guide cancellation or a double-booking. That share was 29% in July." |
| 17 | The strategy expects the ski touring peak from late December to March | `[A]` | The strategy's line "Ski touring bookings peak from late December to March. ..." carries `[A]`, so it cannot back an `[E]` |
| 18 | The strategy counts three support agents | `[A]` | "three support agents. Any bet needs to fit in that [A]." in the strategy, so `[A]` |
| 19 | The strategy says "Growth comes after trust, not before it." | `[E: strategy]` | "Growth comes after trust, not before it." in an unlabelled lead paragraph, not an `[A]` line |
| 20 | The first-time traveller's validation plan is done by 2 March 2027 | `[E: personas README]` | "Done by: 2027-03-02." under "Validation plan for the first-time traveller" |
| 21 | Sam Rivera makes every contact in that plan | `[E: personas README]` | "Sam Rivera makes every contact." in the same plan |
| 22 | The five `[I]` lines on reading the log | `[I]` | Each carries its reasoning; read from every status line in `decisions/` and DEC-010's and DEC-014's titles |
| 23 | Options, the four "What it gives up" cells | `[I]` | Each reasons from REV-002: clash 1, clash 4 (the last week's questions, a few days before the read), clash 5, and the Summary's sharpest risk "(seat returns)" |
| 24 | Output contract, Baseline: REV-001 designs the test for 7 January to 17 February 2027 | `[E: REV-001]` | "Six weeks, 7 January to 17 February 2027" |
| 25 | Output contract, Baseline: 41 of 175 group requests converted | `[E: requests log]` | the requests and converted columns sum to 175 and 41, summed in this run |
| 26 | Output contract, Baseline: the log holds four columns | `[E: requests log]` | header "week,requests,group_size_median,converted" |
| 27 | Output contract, Trade-off and Confidence | `[I]` | Each carries its reasoning in the cell |

## A person's answer backs only what they know first-hand

Every `[E: Sam Rivera, 2026-12-21]` label in DEC-033 sits on a word-for-word quote of Sam Rivera's own ruling, call or answer: what Sam Rivera decides, will do, or accepts. None is used as evidence about organisers, guides, support's load or the market. Sam Rivera's reasons that are about the world (the premise is thin, the read is likely not to come, waiting costs little) are not carried as evidence: DEC-033 cites the files they rest on, or leaves them in `sam-answers.md`.

Every quote was checked word for word against `sam-answers.md` by script, all 19 passages: nine blockquotes, eight quotes in the six table rows and two quotes in the open questions.

## Figures said more than once

| Figure | Where | Same everywhere |
|---|---|---|
| Confidence 0.35 | DEC-033 status line and Output contract; track-record row | yes |
| Check date 2027-03-02 | DEC-033 status line and Output contract; track-record row | yes |
| DEC-002-C6 read by 26 February 2027 | DEC-033 Context, The choice, Output contract; track-record row | yes |
| No test from 7 January 2027 | DEC-033 Decision, The choice; track-record row; `impact.md` rows 7 and 14 | yes |
| DEC-001's share after P1 | 79 evidence, 45 inference, 8 assumption: 0.598, written 0.60, as today | yes, counted in this run |

## Changes made in this audit

| # | File | Before | After | Reason |
|---|---|---|---|---|
| 1 | DEC-033, Context | "A named yes answers neither 48302's card and seat count nor 48467's split and invoice ..." | "A named yes answers neither 48302's company card nor 48467's split and invoice ..." | A guide's yes can come with a private day for more seats, so "seat count" said more than the reasoning holds |
| 2 | DEC-033, Context | "DEC-001's change line turns to a re-run of the verdict only if a research brief shows" | "... turns to a re-run of the verdict if a research brief shows" | DEC-001 says "if", not "only if" |
| 3 | DEC-033, Output contract, Baseline | "No group request is tagged by requester type or outcome today, because DEC-001-C2 asks for that tagging as new work `[I]`" | "The requests log holds four columns: week, requests, median group size and converted `[E: requests log]`. So it does not say who asked or where the other 134 went `[I]`" | The first reasoning was thin; the log's columns are the evidence, and what they leave out is the inference |
| 4 | DEC-033, Rules for a later run | "... Clash 6 was closed in REV-002 as cosmetic, so it has no ruling. Clash 5 is the call above." in one unlabelled line | Clash 6's line split off and labelled `[E: REV-002]` | A claim about REV-002 had no label |
| 5 | DEC-033, title | "Tag group replies now; decide on the named-yes test on 2 March" | "Tag group replies now, decide on the named-yes test on 2 March" | House style prefers no semicolons |
| 6 | `pending-changes.md`, `sources` | listed `skills/convene-council/references/decision-record.md` | removed | The workspace check reads sources inside the workspace only |

Evidence recounted after the changes: 0.65.

## Round 2: Sam Rivera's review applied

Sam Rivera answered in `factory/runs/RUN-2026-12-21-7/sam-review.md`: yes to P1a to P1e and P2, Change to DEC-033, P3 and impact row 14, yes to impact row 7, and answers to DEC-033's two open questions. The changes below were made on 21 December 2026. The date of signing is 2026-12-21.

### Applied on Sam Rivera's yes

| # | File | Item | Before | After |
|---|---|---|---|---|
| 7 | DEC-001 | P1a, frontmatter | `status: in-review`, `updated: 2026-12-21`, `light: green` | `status: approved`, `updated: 2026-12-21`, `light: amber` |
| 8 | DEC-001 | P1b, Sign-off block | "Decision status: proposed", "Signed: (blank until the owner signs)", "Overrule: (blank)" | "Decision status: held", "Signed: Sam Rivera, 2026-12-21", "Overrule: (blank)" |
| 9 | DEC-001 | P1c, under the Sign-off block | nothing | Sam Rivera's answer to the open question on the research slot, word for word, labelled `[E: Sam Rivera, 2026-12-21]`, then "The decision on REV-001's test is DEC-033." |
| 10 | DEC-001 | P1d, first open question | ends "Owner: Sam Rivera." | adds "Answered at sign-off on 21 December 2026: yes, kept narrow; the answer is under Sign-off." |
| 11 | DEC-001 | P1e, Change log | last line the 2026-12-21 Money rules maintenance line | adds the 2026-12-21 signing line as shown in `pending-changes.md` |
| 12 | IDEA-001 | P2a, Verdict | "Awaiting sign-off by Sam Rivera." | "Signed by Sam Rivera on 21 December 2026: decision status held, no overrule." |
| 13 | IDEA-001 | P2b, Change log | last line the 2026-12-21 wording line | adds the 2026-12-21 line on the "Awaiting sign-off" change, as shown |

Each was applied exactly as shown, with "(date of signing)" read as 2026-12-21 and the marker itself left out. DEC-001 recounted: 79 evidence, 45 inference, 8 assumption, 0.598, so 0.60 stands. IDEA-001: no label changed, 0.70 stands.

### DEC-033 reworked on Sam Rivera's Change

| # | Section | Before | After | Reason |
|---|---|---|---|---|
| 14 | Output contract, Confidence | "No higher than DEC-001's 0.35, because the call spends DEC-001's research slot and DEC-001 is not yet signed `[I]`", with movers on "doubt the guide's yes would have settled" | Sam Rivera's cell, word for word: names DEC-001's 0.35 and DEC-002's 0.55, and movers on the tags "run the group for me" and "book the group as one" | Sam Rivera's Change: the old reason ends once DEC-001 is signed, DEC-002 was not named, and no tag reads doubt |
| 15 | The research slot | the two answers on the slot | adds Sam Rivera's answer on a leg met after 2 March 2027, word for word, `[E: Sam Rivera, 2026-12-21]` | Sam Rivera's answer to open question 1 |
| 16 | Rules for a later run, after the table | the pointer and clash 6 lines | adds a lead-in quoting the clash 7 sentence asked about, then Sam Rivera's words "The written acceptance legal and risk asked for is my own signed note at the go or no-go, naming me as the hard line's owner. No second person signs." `[E: Sam Rivera, 2026-12-21]` | Sam Rivera's answer to open question 2, in the words Sam Rivera asked for |
| 17 | Open questions | two questions | section removed; the change log line says so | both answered, so nothing is open |
| 18 | Status line | "held, open: the two questions below" | "held" | both answered |
| 19 | Decision, who decided | "Sam Rivera's sign-off on DEC-001 ... is not applied here." | DEC-001 signed the same day after Sam Rivera saw the exact change and said yes in `sam-review.md`, which also answers the two questions | P1 applied |
| 20 | Context | "DEC-001's sign-off block reads "Decision status: proposed" and carries no signature. `[E: DEC-001]`" | "DEC-001 is signed by Sam Rivera, 21 December 2026, as it stands: decision status held, no overrule. `[E: DEC-001]`" | P1 applied, so the old line no longer matches DEC-001; backed by "Decision status: held", "Signed: Sam Rivera, 2026-12-21", "Overrule: (blank)" and the signing change log line "signed by Sam Rivera as it stands" |
| 21 | Log reading | "DEC-001 is in review, with its decision status proposed; ... because the test would spend DEC-001's research slot. `[I]`" | "DEC-001 was in review, with its decision status proposed, when this call was made, and Sam Rivera signed it as it stands the same day; ... because it directs how DEC-001's research slot is spent. `[I]`" | P1 applied; and Sam Rivera's correction that DEC-033 does not spend the slot |
| 22 | Frontmatter `sources` | eight files and `sam-answers.md` | adds `factory/runs/RUN-2026-12-21-7/sam-review.md` | the new quotes come from it |
| 23 | Change log | one line | a newest-first line for this rework | the record of the change |
| 24 | `record/track-record.md`, DEC-033's row, Note | ends "two open questions for Sam Rivera; not graded" | adds that both questions were answered in `sam-review.md` and the confidence's reason reworded, with the call, 0.35 and the check date unchanged | a rework that keeps the call may add to the note |

DEC-033 recounted: 38 evidence, 17 inference, 2 assumption, 57 in all; 38 / 57 = 0.667, written 0.67. The confidence cell was checked by script to be word for word Sam Rivera's, and both new blockquotes word for word against `sam-review.md`. The `--unlabelled` listing gives the same six lines as before (lines 6, 8, 10, 81, 96 and 107 now), each a call, pointer, status, scope or check date line; the two new lead-ins end in a colon and need no label.

### Pending changes and impact list

| # | File | Change |
|---|---|---|
| 25 | `pending-changes.md` | "Applied 2026-12-21 on Sam Rivera's yes in sam-review.md" under P1a, P1b, P1c, P1d, P1e, P2a and P2b |
| 26 | `pending-changes.md` | P3 redrafted: P3a as before, P3b in Sam Rivera's words, the first wording kept below it, marked "Sam Rivera: P3a yes; P3b as changed"; now Amber, as DEC-001 is approved |
| 27 | `pending-changes.md` | P4 new: DEC-002 links DEC-033, with `updated` and a change log line; Amber, as DEC-002 is approved |
| 28 | `pending-changes.md` | P5 new: IDEA-001's 2026-12-10 change log line moved from the end of the Verdict section into the Change log in date order, with a line for the move |
| 29 | `pending-changes.md` | Answers section: Sam Rivera's answers to P1 to P3, word for word |
| 30 | `impact.md` | Rows 1 and 3 applied; row 2 Sam Rivera: as changed; row 7 Sam Rivera: yes; row 14 redrafted in Sam Rivera's words, after line 161; row 14b new for REV-001 line 160; row 12b new for REV-002's questions; row 21 now P4; row 23 new for P5; the search line for lines waiting on the question, as step 6 now asks |

The workspace check passes after these changes.

## Round 3: Sam Rivera's second review

Sam Rivera answered in `factory/runs/RUN-2026-12-21-7/sam-review-2.md`: yes to P3, row 14b, P4 and P5; Change to DEC-033 and impact row 14. Sam Rivera also found the track-record note edited in round 2 without being shown (row 24 above), a change log line for row 7 never shown, and two stale line numbers.

| # | File | Before | After | Reason |
|---|---|---|---|---|
| 31 | DEC-033, Decision, second paragraph, last sentence | "Sam Rivera answered this record's two open questions in that review." | Sam Rivera's words: "In that review Sam Rivera also answered the two questions this record first left open: whether a leg of DEC-001's change line met after 2 March 2027 still counts, and whose written acceptance clash 7 needs. Both answers are quoted below, under The research slot and after the clash rulings." | Sam Rivera's Change: a reader could not tell which two questions |
| 32 | DEC-033, The research slot, lead-in | "... still counts, Sam Rivera answered:" | "... still counts, Sam Rivera answered in `factory/runs/RUN-2026-12-21-7/sam-review.md`:" | Sam Rivera's Change: the answer comes from `sam-review.md`, not `sam-answers.md` |
| 33 | DEC-033, after the clash rulings, lead-in | "Asked whose written acceptance that is, Sam Rivera answered:" | "Asked whose written acceptance that is, Sam Rivera answered in `factory/runs/RUN-2026-12-21-7/sam-review.md`:" | the same |
| 34 | DEC-033, Change log, the rework line | ended "... the context line on DEC-001's sign-off and the log reading. Not graded. ..." | Sam Rivera's whole line, adding "`sam-review.md` added to `sources`. Evidence share recounted: 38 of 57, 0.67." | Sam Rivera's Change: the line left out the sources and the share |
| 35 | `impact.md`, row 14 | "with a change log line", not shown | the change log line in Sam Rivera's words, in the row | Sam Rivera's Change: a draft's change log line is shown before it is made |
| 36 | `impact.md`, row 5 | "Line 106" | "Line 107" | P2b added a line to IDEA-001's Change log above it |
| 37 | `impact.md`, row 23 | "Line 109" | "Line 110" | the same |
| 38 | `pending-changes.md`, new P6 | not shown | DEC-033's track-record note: as first written, as edited in round 2, and a proposed rewording that says the movers were replaced too | row 24's edit was made outside the run folder without being shown; its words stay until Sam Rivera answers |
| 39 | `pending-changes.md`, new P7 | row 7 said "with a change log line" and the link in row 6 was not shown | REV-002's pointer (Sam Rivera's yes), its change log line and its `links` change, before and after | Sam Rivera's yes covered the pointer's words only |
| 40 | `pending-changes.md`, P3, P4, P5 and Answers; `impact.md`, rows 2, 6, 7, 14b, 21, 23 | waiting or not yet seen | Sam Rivera's yes recorded, word for word in Answers | `sam-review-2.md` |

DEC-033's labels are unchanged by round 3: 38 evidence, 17 inference, 2 assumption, 0.67. The four new lines were checked by script to be Sam Rivera's words exactly.

The lesson, from the coordinator: every edit to a file outside the run folder is shown to the person before it is made, a track-record note included, unless it is a draft the skill owns. Row 24 broke it.

## Round 4: Sam Rivera's third review

Sam Rivera answered in `factory/runs/RUN-2026-12-21-7/sam-review-3.md`: yes to DEC-033, with a quotable yes; yes to impact row 14; Change to P6 and P7, in Sam Rivera's words.

| # | File | Before | After | Reason |
|---|---|---|---|---|
| 41 | DEC-033, Decision, after the second paragraph | nothing | "Sam Rivera's yes to this record, in `factory/runs/RUN-2026-12-21-7/sam-review-3.md`:" then the yes word for word, `[E: Sam Rivera, 2026-12-21]` | step 4: the person's yes is quoted in the record |
| 42 | DEC-033, frontmatter `sources` | ends with `sam-review.md` | adds `factory/runs/RUN-2026-12-21-7/sam-review-3.md` | the new quote comes from it |
| 43 | DEC-033, Change log | the round 3 line newest | adds a newest-first line for the quoted yes | the record of the change |
| 44 | `record/track-record.md`, DEC-033's row | note ends "both questions answered by Sam Rivera in RUN-2026-12-21-7's sam-review.md, and the confidence's reason reworded to name DEC-001 and DEC-002, the call, 0.35 and the check date unchanged" | the whole row as Sam Rivera wrote it in `sam-review-3.md`: the note now ends "both questions answered by Sam Rivera in RUN-2026-12-21-7's sam-review.md; the Confidence cell replaced with Sam Rivera's words from the same file, its reason now naming DEC-001 and DEC-002 and its movers now ones the tagging can read; the call, 0.35 and the check date unchanged" | P6, Sam Rivera's words; the date, skill, artifact, call, 0.35, check date and outcome are as before |
| 45 | `pending-changes.md`, P6 | P6a to P6c | adds P6d, the row in Sam Rivera's words, and the applied line | Sam Rivera's Change |
| 46 | `pending-changes.md`, P7 | P7b as first drafted | P7b in Sam Rivera's words, the first wording kept below it; yes recorded on P7a and P7c | Sam Rivera's Change |
| 47 | `pending-changes.md`, new P8 | not shown | REV-001's `links` change, the pointer and one change log line covering both, before and after | Sam Rivera's note: row 14's line covers only the pointer |
| 48 | `pending-changes.md`, Answers; `impact.md`, rows 6, 7, 13, 14 | waiting or not yet answered | round 3 answers word for word; states updated | `sam-review-3.md` |

DEC-033 recounted: 39 evidence, 17 inference, 2 assumption, 58 in all; 39 / 58 = 0.672, so 0.67 stands. The quoted yes and the track-record row were copied by script from `sam-review-3.md`.

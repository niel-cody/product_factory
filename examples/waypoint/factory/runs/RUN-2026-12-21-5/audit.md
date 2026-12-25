---
id: RUN-2026-12-21-5-audit
type: run
title: Self-audit of the leadership review of the support test
status: draft
station: signal
owner: Sam Rivera
links: [RUN-2026-12-21-5, REV-002, REV-001, DEC-001, DEC-002]
sources: [ideas/REV-002-leadership-review-of-the-support-test.md, factory/runs/RUN-2026-12-21-5/seat-returns.md, ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-30-group-requests.csv, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/product-brief.md]
updated: 2026-12-21
graded: none
light: green
---

# Self-audit of the leadership review of the support test

File audited: `ideas/REV-002-leadership-review-of-the-support-test.md`. Labels after the audit: 23 evidence, 34 inference, 2 assumption, 59 in all; 23 / 59 = 0.390, written 0.39. The workspace check passes.

## How it was checked

- Every `[E]` line was read against its file open beside it. The backing words are below.
- Every seat's words point to "(seat returns)" with no label, as step 7 sets. Each pointer was read against the answer in `seat-returns.md`; the review's line says only what the seat said, shortened.
- `--unlabelled` listed 80 lines. Each was read: the question, the run note on how the seats ran, the verdict table rows, seat pointer lines, ranked changes, the check date and next steps. Six clash rows carried a judgement with no label; each now carries `[I]` with its reasoning (below). No other unlabelled line states a fact.
- Figures the seats gave were recomputed from the files where the review repeats or leans on them: finance's commission range, the chief executive's weekly rates, data's three-week spread and the test's weekdays.

## Evidence lines and their backing

| Line in REV-002 | Cited file | Backing words in that file |
|---|---|---|
| DEC-001 recommends Not yet ... build nothing before guide calendar sync is live | DEC-001 | "**Not yet, confidence low (0.35).** Spend this half's group bookings research slot on IDEA-001 now, narrowly, write no PRD, and build nothing before guide calendar sync is live." |
| Its sign-off block reads "Decision status: proposed" and carries no signature | DEC-001 | "Decision status: proposed" and "Signed: (blank until the owner signs)" |
| DEC-002 is a held Go ... signed by Sam Rivera on 2026-12-20 | DEC-002 | "**Go, confidence medium (0.55).**"; "Decision status: held"; "Signed: Sam Rivera, 2026-12-20" |
| DEC-002-C6 asks the support lead to repeat the cause review ... by 2027-02-26 | DEC-002 | "Ask the support lead to repeat the cause review on the 100 most recent double-booking tickets opened in January 2027, with the 14 December method, and read it against the January reach line by 2027-02-26" |
| REV-001 holds that "the guide or office sets up any one-off listing as today" | REV-001 | Intervention row, word for word |
| Support's reply to the family of nine was summarised as "Explained seats are booked individually" | support export | Ticket 48412: "for nine people (three generations)"; "**Agent:** Explained seats are booked individually."; the header: "Agent replies are summarised where they ran long." |
| "Growth comes after trust, not before it." | strategy | Opening paragraph, word for word, unlabelled in its file |
| November net revenue was £232,661 on £1,938,840 GMV | monthly metrics | Row 2026-11: gmv_gbp 1938840, net_revenue_gbp 232661 |
| The one priced group, ticket 48412, was £540 for nine | support export | "Guide offered a private departure for nine at £540" |
| In ticket 48302 a guide "replied with a quote by email, off platform" | support export | "Passed the request to two guides by message. One replied with a quote by email, off platform." |
| The requests log holds one row per week in four columns | requests log | Header: week, requests, group_size_median, converted; 12 weekly rows |
| A hold ends after 48 hours with no reminder to anyone | glossary | "Ends after 48 hours with no reminder to anyone." |
| Support handled 1,148 tickets in October ... up from 29% in July | support export | "the team handled 1,148 tickets in October ... 251 (36%) were about availability, a guide cancellation or a double-booking. That share was 29% in July." |
| The December cause review took one agent, with a second checking 20 cases | cause review | "One agent did the review, and a second agent checked 20 cases picked at random." |
| A guide may cancel for weather, conditions or safety up to the start time ... full refund | glossary | "A guide cancelling for weather, conditions or safety, up to the start time. The traveller gets a full refund of what they paid Waypoint." |
| Waypoint's guides run trips in the UK, Ireland, the Alps and Norway | product brief | "Guides run hiking, climbing, sea kayaking and ski touring trips in the UK, Ireland, the Alps and Norway." |
| Ticket 48412 carries a family member's age in its message | support export | "My dad is 74, is that all right?" |
| Clash 5: trust before growth; 36% of traveller tickets; DEC-002-C6 owed by 2027-02-26 | strategy; support export; DEC-002 | As the rows above |
| Baseline: 41 of 175 converted; 1,148 tickets in October; REV-001 labels support's time an assumption | requests log; support export; REV-001 | Weekly rows sum to 175 and 41; as above; "Support's time on every group request for six weeks [A]" |

Assumption lines: the three support agents and the ski peak each carry `[A]`, because the strategy labels both lines an assumption.

## Figures recomputed

| Figure | From | Result |
|---|---|---|
| Finance: 12% of £540; GMV per seat; commission on 41 groups | glossary, ticket 48412, November row | £64.80; £1,938,840 / 15,402 = £125.88; £2,657 to £5,576 over 12 weeks, about £960 to £2,010 a month at 52 weeks over 12 months, 0.4% to 0.9% of £232,661. The seat's "under 1%" holds; its £900 to £1,900 is the same sum over three months |
| Chief executive: 13.5, 13.25 and 17 requests a week | requests log | 54, 53 and 68 over four weeks each. Holds |
| Data: "6 of 38 (16%) to 14 of 49 (29%)" for three-week blocks | requests log | Both are real sums, but of any three weeks taken together. Three weeks in a row run from 7 of 39 (18%) to 11 of 42 (26%); three alternate weeks from 7 of 41 (17%) to 11 of 40 (28%). The review says so in the data subsection and keeps the seat's point on the narrower range |
| Data: the last test week ends on Wednesday 17 February | calendar | 7 January 2027 is a Thursday, 17 February 2027 a Wednesday. Holds |
| Finance and the test: standard error of about 9 points | the log's 23.4% and 45 a side | sqrt(2 × 0.234 × 0.766 / 45) = 0.089; × 1.645 = 14.7 points. Holds |

## Lines changed in the audit

| Where | Before | After | Reason |
|---|---|---|---|
| Finance subsection | "Those figures check out against the files: 12% of £540 is £64.80, November GMV over seats is about £126 a seat, and November net revenue was £232,661. [I]" | Two lines: the arithmetic as `[I]`; "November net revenue was £232,661 on £1,938,840 GMV." as `[E: record/metrics/marketplace-monthly.csv]` | One claim per label; the revenue figure is in its file, the arithmetic is worked here |
| Engineering subsection | "A hold ends after 48 hours with no reminder to anyone, so a lapsed hold could read as a lost booking." as one `[E]` | The glossary fact as `[E]`; "So a hold that lapses during a test could read as an organiser not booking, as the seat warns." as `[I]` | The glossary does not say what a lapse reads as in the test |
| Engineering subsection; ranking note | "holds weekly totals" | "holds one row per week" | A median group size is not a total |
| Convened, context line | "checked seat by seat in the run's `input.md`" | "each seat's minimum in seat-picking.md's table was found in the workspace before the briefs were written" | A run's `input.md` is never cited |
| Confidence, baseline | "No file measures support's minutes per group request, and REV-001 labels support's time an assumption [I]" | The first part `[I]`, read across every signal and metrics file; the second `[E: ideas/REV-001-group-booking-behavioural-read.md]` | One claim per label; the second is in REV-001 |
| Summary, third sentence | "... six weeks of peak support time, beside the January cause review DEC-002-C6 owes by 2027-02-26, that ends with no read on one arm, as product, the chief executive and data each warn (seat returns)." | "The sharpest risk, which product, the chief executive and data each warn of, is six weeks of peak support time that end with no read on one arm (seat returns)." | A fact the review adds cannot sit on a seat pointer; the DEC-002-C6 date is labelled in Convened |
| Clashes 1, 2, 3, 4 and 6, "Real or cosmetic" | each judgement unlabelled | each carries `[I]` with its reasoning | The review's own judgement is an inference |
| Clash 3 outcome | "which stops the named yes and keeps the arms alike" unlabelled | the same, with `[I]` | The review's offer rests on reasoning |
| Clash 4, "Real or cosmetic" | "a one-week slip ends the test on 24 February and leaves the last arm short before 2 March" | "a one-week slip ends the test on 24 February, so the last week's one question, sent seven days after the yes, goes out after the 2 March read" | Worked from REV-001's seven-day question: 24 February plus seven days is 3 March |

Evidence recounted from the labels after these changes: 23 / 59, 0.39, in the frontmatter.

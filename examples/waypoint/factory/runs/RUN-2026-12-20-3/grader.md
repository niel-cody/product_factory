---
id: RUN-2026-12-20-3-grade
type: run
title: Grade for PRD-001 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001, IDEA-002, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, ideas/IDEA-002-guide-calendar-sync.md, record/track-record.md, decisions/DEC-002-guide-calendar-sync-verdict.md, research/RES-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/personas/README.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001 at station prd

## Inputs
- Output: `prds/PRD-001-guide-calendar-sync.md`; `ideas/IDEA-002-guide-calendar-sync.md` (the PRD-001 link and its change log line only); the write-prd row in `record/track-record.md`.
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: `skills/write-prd/SKILL.md`, with `references/prd-format.md` and `references/why-and-validation.md`.
- Sources read: every file in PRD-001's `sources` and every `[E]` path it cites (DEC-002, RES-002, the funnel CSV, the cause review, the interviews, the support export, the competitor summary, the strategy, the glossary, the persona README), each read in full; the app reviews searched for the one quote cited; `context/product-brief.md` is in `sources` but no line cites it. Sam Rivera's two answers of 2026-12-20, given word for word in the grading brief, as the source for the two `[E: Sam Rivera, 2026-12-20]` labels. `factory/reversibility.yaml` for the light.
- Destination: the next station, grill (`grill-me`), which writes a grill record and amends this draft inside the workspace: class `write-workspace-draft`, Green.
- Plan: about 60 numbers, 92 labelled claims (75 `[E]`, 13 `[I]`, 4 `[A]`), 4 links in `links` and 4 in Related; passes run in sequence by one agent, because this client gave the grader no sub-agent tool. The PRD runs to about 4,900 words, over the 1,500 at which the skill splits passes 3 and 4.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, users, goals and success metrics, scope, non-scope, rules and open questions present; `links` holds IDEA-002 and DEC-002 |
| Definition of done | fail | Item "every claim is labelled" not met: two unlabelled claims (finding 2). Every other item met; item 4 met in substance, with a wording slip (finding 4) |
| Numbers | pass | about 60 traced, 0 wrong, 0 untraced; one figure tied to the wrong list (finding 5) |
| Claims | fail | by level: L1 7, L2 25, L3 33, L4 0, L5 2, L6 8; unsupported as labelled 4 (finding 1) |
| Labels | fail | evidence share stated 0.82, recomputed 75 of 92 = 0.82; three inferences and one summary carry `[E]` (finding 1); two claims carry no label (finding 2) |
| Contract | pass | Baseline 2.8 per 100 with source; trade-off named; confidence 0.4 with what moves it, no higher than any part of the bet (Q5, Q7, Q8 at 0.4); check date 2027-06-30 with what is read |
| Frontmatter | pass | every field present and valid; title 50 characters, sentence case; every `sources` path exists |
| Links | pass | IDEA-002, DEC-002, RES-002, CTX-002 resolve; Related paths resolve; IDEA-002 links back to PRD-001 |
| Voice | pass | no em dashes, no banned words, headings in sentence case, British spelling |
| Destination | pass | workspace draft; no contact details or named party's figures; interview and ticket quotes unattributed |

## Findings
1. Major. Labels and claims. Problem line 1, Why "What a read cannot do", the Rules row of the stage table, the seat counts line in Non-scope. Four `[E]` lines cite a summary in place of the file that holds the fact, and three of them cite a line their source labels as inference. Evidence: line 37 cites `ideas/IDEA-002`, which itself cites the interviews for that line; line 58 (2.8% falling to about 1.2%) cites RES-002, whose finding 2 labels the same sum `[I]`; line 67 ("No file says what the law asks") cites RES-002, whose finding 5 labels it `[I]`; line 128 ("goes past the strategy's rule") cites RES-002, whose finding 5 labels it `[I]`. RES-002 is a draft research brief, rung 6 on the source ladder, and the frontmatter standard says to cite the signal, not the summary. The substance holds: I recomputed 230 of 8,337 = 2.76%, times 0.45 = 1.24%. Fix: line 37 cites `signals/2026-11-18-guide-interviews.md`; line 58 becomes `[I]` with the sum in the sentence, or cites the cause review, the funnel and the strategy part by part; line 67 cites DEC-002, as line 165 does for the same fact; line 128 cites `context/strategy.md` for the rule and labels the step past it `[I]`. Then recount `evidence`.
2. Major. Labels, and the definition of done ("every claim is labelled"). Problem, line 45, and Risks, line 166. Two claims carry no label: "The count may be low." and "Refunds for double-bookings continue as today until the read reaches them." Evidence: the frontmatter standard counts a line that says something is true about the product or the world as a claim, and the passes rate an unlabelled claim a major. Fix: label each, for instance "The count may be low, because the funnel counts only one cancellation reason [I]", and "[I]" with its reasoning on the refunds line.
3. Minor. Goals and success metrics, headline row; the Outcome row of the stage table. The headline counts double-bookings "among pilot guides with a connected feed", while Sam Rivera's answer, the Outcome row and the strategy's stop signal say "among the pilot guides" / "among pilot guides". Evidence: Sam Rivera answered: "Headline: double-bookings among the pilot guides, down by at least half in six weeks"; `context/strategy.md` bet 1 stop signal. A guide whose feed stops being read could fall out of the headline, which softens the bar. Fix: say every pilot guide counts, whether or not the feed is still read, or drop "with a connected feed".
4. Minor. Goals and success metrics, the headline, diagnostic and departure days rows. Each baseline reads "measured before the pilot starts", not "measured by <date>", as the definition of done words it. The Q6 pointer carries 2027-02-26, so the date is in the PRD, one hop away. Fix: write "measured by 2027-02-26 through booking data by guide (open: Q6)".
5. Minor. Non-scope, the calendars with no feed line. "34 of the 100 cases began in one of these" follows a list (rotas, printed sheets, roster apps, website tools, email bookings) that leaves out phone sales. Evidence: the cause review gives 34 no-feed cases: 17 phone sales, nine website tools or email bookings, eight rotas or printed sheets; the listed kinds hold 17. Fix: put phone sales in the bold list, or give 17 for the kinds listed.
6. Minor. Labels. Three slips: lines 115 and 129 cite the strategy for dropping titles, descriptions, locations and attendees, and line 129 says "The strategy rules them out", but the strategy names only "event titles or attendees" (descriptions and locations are this PRD's own decision, which needs no label); Q8 carries `[A]` inside an open question row, where the standard says question lines carry no label; line 33 quotes Sam Rivera without naming him in the sentence ("Sam Rivera answered: ..." is the form). Fix: limit the two strategy lines to titles and attendees; drop the `[A]` from Q8; start line 33 "Sam Rivera answered on the risk register: ...".
7. Minor. Open questions. Several places a question holds up do not say so beside them, as the format asks: Order 3 (Q1, Q3), Order 4 (Q2), the Problem, Build and Rules rows of the stage table (Q1, Q3, Q2), and the second-measure row of the metrics table (Q9, named only in the note below it). Fix: add `open: Qn` beside each.

## Unverifiable
- IDEA-002: I cannot tell from the file alone that the PRD-001 link and the change log line are the only edits, because the workspace has no version history here. The change log says "No claim changed"; the evidence share still recomputes to 0.71, as its frontmatter says.
- The two `[E: Sam Rivera, 2026-12-20]` labels rest on answers I hold only in the grading brief, not in a workspace file. Both quotes match those answers word for word.

## Assumptions to state
- Every pilot guide connects a feed at the start of the pilot, so "pilot guides" and "pilot guides with a connected feed" are the same group on day one.
- Booking data can be cut by guide at all (Q6 asks it; the headline and two guardrails rest on a yes).
- The 50 pilot guides double-book often enough over 12 weeks for a fall of half to be read in six (no figure gives their expected count).
- A refreshed read lets few enough sales through that a reach of 55 of 100 can still clear half (named in the confidence line, not as an assumption).
- The support lead's January review uses the same method as 14 December (DEC-002-C6 sets it; the PRD depends on it).

## Contract
- Baseline: about 60 numbers, all traced (0 wrong, 0 untraced); 92 labelled claims, 75 evidence (L1 7, L2 25, L3 33, L5 2, L6 8; 4 unsupported as labelled), 13 inferences, 4 assumptions; 7 of 10 rubric rows pass.
- Trade-off: the cheapest fix is relabelling about eight lines and adding markers and a date, which costs nothing in substance; the evidence share drops to about 0.77 once the four summary citations become `[I]` or move to their signals.
- Confidence: high. Every figure recomputed from files I read in full; it would drop only if the grading brief's quotes of Sam Rivera differ from what Sam Rivera said.
- Check date: 2026-12-21, the re-grade after the doer's fix.

GRADE: fail LIGHT: red

# Label audit of DEC-001, RUN-2026-12-09-1

An output of RUN-2026-12-09-1. Every claim line in `decisions/DEC-001-private-group-departures-verdict.md` was read with its cited file open, against the closing section of `standards/artifact-frontmatter.md`: each `[E]` says only what its file says, one claim per label, reasoning inside `[I]` lines, quotes word for word, no run `input.md` cited. The workspace quote check was run after the rework and passes on DEC-001 and IDEA-001.

## Counts

| | Evidence | Inference | Assumption | All | Share |
|---|---|---|---|---|---|
| Before (RUN-2026-12-08-1) | 75 | 34 | 7 | 116 | 0.65 |
| After | 132 | 45 | 7 | 184 | 0.72 |

The rise in evidence labels comes from the council's own words. Each member's position, quote, "says no" line and round line now cites `factory/runs/RUN-2026-12-08-1/council-transcript.md`, which records what the member said: 58 labels. Before, those lines carried no label, or carried a signal or the strategy, which did not hold the words.

Claim lines in the reworked record: 152. Citations by file: council transcript 58, guide interviews 19, strategy 12, support export 9, group requests log 9, app store reviews 8, glossary 4, monthly metrics 3, competitor summary 3, persona README 3, booking funnel 2, Sam Rivera's answer 1, IDEA-001 1. No `input.md` is cited.

## The grader's findings, and what changed

| Finding | Before | After |
|---|---|---|
| 1, clash 1 side A | PER-002's "A private departure that only fills one guide's boat is no use to me" beside `[E: signals/2026-11-18-guide-interviews.md]` | Attributed to PER-002 and cited to the transcript; the office manager's condition cited separately to the interviews, with no quote marks |
| 1, clash 1 side B | "a rota in all but name" beside `[E: context/strategy.md]` | Attributed to PER-009 (proto-persona) and cited to the transcript; the strategy cited only for its own words, "No rotas, staff management or accounting" |
| 2a | "Guides accept group booking only if they set the limit." | "One guide's review accepts groups only with a guide-set limit." |
| 2b | "Groups already reach guides off Waypoint with no structured ratio check." on the support export | "One team request got an email quote off Waypoint." `[E]`, plus a separate `[I]` that groups handled off Waypoint have no guide limit set in the product, with its reason |
| 2c | "The guide decides whether a trip runs, so a feature that sets group size for guides is out of bounds." `[E: context/strategy.md]` | The strategy's sentence quoted as `[E]`; the conclusion on group size an `[I]` line with its reason |
| 2d | "Part of the problem may be people not finding what already exists, because a booking can already hold several seats." `[E: context/glossary.md]` | Split: the glossary fact `[E]`; "part of the problem may be..." `[I]` |
| 2e | Item 6 "a new guide whose two family enquiries went nowhere"; roster "lost two family bookings" | Both now say what the interview says: two families asked by message and the guide did not know how to make a private departure for them. PER-003's stronger "both bookings went nowhere" stays as its own words, cited to the transcript, with a line saying the interview does not go that far |
| 2f | Item 14 "travellers report booking seats one at a time" cited only the glossary and metrics | Adds the support export (ticket 48302) and the reviews (review 8) |
| 2g | PER-008's "above glacier and multi-pitch ratios" cited only the requests log | Split: the medians `[E: requests log]`, the ratios `[E: interviews]`, the comparison `[I]` |
| 3, the Go test | Meeting the test read as Go | The test adds takings per one-off private listing of at least £428 (twice November's £214 average booking value). Meeting it now leads to a re-run of idea-to-verdict that rescores viability on the takings and fit on the strategy's condition, not straight to Go |
| 4, sync first | Clash 3 closed with no change; "A Go in March means a PRD ... unless Sam Rivera changes the strategy" | New DEC-001-C7 (needed before launch): no build before calendar sync is live, any PRD names sync as a dependency. Clash 3 points to C7, the change line carries PER-007's condition and PER-002's "as soon as calendar sync lands", and an open question asks when sync is live |
| 5, proto marks | PER-006 and PER-009 unmarked in clash 1 | "(proto-persona)" beside both |
| 6, strategy wording | "no build time from January to June 2027" and "no build time this half" cited to the strategy | The strategy's words, "it does not get build time until the evidence is clearer", quoted where the strategy is cited; the half-year reading labelled `[I]`. A note under the success criteria says the shorthand was the chair's and went into the member briefs |
| 7, IDEA-001 | Two `[E: factory/runs/.../input.md]` labels; `updated` 2026-12-04; no change log line for the link | Invoice line relabelled `[A]` as Sam Rivera's belief; change log line unlabelled; `input.md` paths removed from `sources`; `updated: 2026-12-09`; two change log lines added; share recounted 0.70; `graded` stays pass |

## Other lines the audit changed

| Where | Before | After | Why |
|---|---|---|---|
| Recommendation | "Organisers cannot book a group as one, and four kinds of source show it." with four labels on one line; a second line joining two facts and a conclusion | Split into one line per source, then an `[I]` for the confidence reasoning | One claim per label. The requests log counts requests; it does not show organisers cannot book as one |
| PER-005 | "A family booked five seats one by one..." | "A traveller booked five seats one by one... wished for "a family option"" | The review is one traveller writing about a family; the quote is word for word |
| PER-005 | "So research should find out..." `[I]` | Reason moved inside the line | Reasoning inside the `[I]` |
| PER-006 | "Both interviewed outfitters take team days off Waypoint." | "...take team or group days by phone or email quote rather than on Waypoint." | The kayak owner names corporate teams and stag groups by phone; the office manager names team days by email |
| PER-006 | 0.7% and 3% as a bare `[I]` | The method named inside the line | Reasoning inside the `[I]` |
| PER-002 | "Splitting a group across guides must stop short of rotas and staff management." `[E: strategy]` | The strategy's words `[E]`, the consequence for splits `[I]` | The strategy does not mention splits |
| PER-002 | "Booked seat by seat, the twelfth person often finds the trip full." | Attributed to the kayak outfitter owner, quoted word for word | Whose words they are |
| PER-003 | "The safety call stays with the guide: "Let me set the limit."" | "One guide's review asks: "Let me set the limit."" | The review is one guide asking; the safety call is the strategy's line |
| PER-007 | "A group of 12 is three guides and one booking..." as a bare quote | Attributed to the kayak outfitter owner interviewed | A real guide's words, not the seat's |
| PER-007 | "Clashes in the busiest month already put leaving Waypoint for that month on the table." | "One outfitter's office manager has considered taking the company off Waypoint for October, the busiest month." | What the interview says, and who said it |
| PER-007 | "A site that reads the calendar wins at 15% against Waypoint's 12%." | "Trailhaus charges 15% against Waypoint's 12% and reads guides' calendars." | The summary gives the prices and the sync; "wins" was the seat's reading |
| PER-009 | "The idea as framed is one checkout within a guide-set limit." | "The idea's hypothesis is one checkout for the whole group within a group size the guide sets." | The idea's own words |
| PER-009 | "The office manager's condition is a split across three guides, which is a rota in all but name." `[E]` `[I]` | Three lines: the condition `[E: interviews]`, PER-009's phrase `[E: transcript]`, when it holds `[I]` | One claim per label, and the phrase attributed |
| PER-009 | "Deposits sit in a client money account..., so the whole fare up front is not on offer." | The strategy's own words, with "full fare up front" quoted | Cite what the file says |
| All members | "In its own terms", "Says no if", round lines unlabelled | Cited to the transcript; quotes checked word for word against it | What a member said is a claim about the record |
| Item 3 | "so many groups exceed one glacier guide's six clients" under two `[E]` | Adds `[I]` for the conclusion | Reasoning labelled |
| Item 5 | "Families and teams often work round it" | "Three organisers worked round it and booked" | Three cases, not "often" |
| Item 9 | "Two outfitters take team days of 12 to 20 off Waypoint" | "Two outfitters take team or group days by phone or email quote" | 12 to 20 is one outfitter's figure |
| Item 11 | "uptake is unknown" under the competitor summary | Moved to its own `[I]` line with its reason | The summary does not say it |
| Item 17 | "no persona books for a club" under the README | Adds `[I]`: none of the 14 roster entries is a club organiser | The README does not say it; it is read from the roster |
| Item 13 working | "The 1,580 seats and 46,223 seats are from those files." | One line per file, saying which figures each holds and that the totals are sums | The files hold the rows, not the totals |
| Seats per booking | "1.7 seats in November" | Adds "15,402 seats over 9,060 bookings" | The file holds the two columns, not the ratio |
| Scores, desirability | Reason under `[E: interviews]` alone | `[I]` with its reasoning; the items listed | The reason joins several files |
| Scores, fit | "research and no build time this half" `[E: strategy]` | The strategy's structure `[E]`, the loose fit `[I]` with its reason | Strategy wording |
| Clash 1 note | "Clash 1 is the guides' safety split from the interviews, carried into the seats." `[E]` | `[I]` with its reason | It is the chair's reading |
| Clash 4 note | "a slot the strategy gives only this half" | "research that Sam Rivera says the strategy offers only this half" | The strategy names no slot; Sam Rivera's answer does |
| Output contract | "guides build a one-off listing by hand" | "a private departure is not a feature today, and guides make a one-off trip to do it" | The glossary's words |
| Output contract | "about 15 group requests a week keep converting at about 23%, and team days stay off Waypoint" `[E]` `[E]` | The past figures `[E]`, "waiting keeps both as they are" `[I]` | A forecast is not in the files |
| Sources | `context/segments.md` listed | Removed | No label cites it |

## Checked and kept

Every other claim line was read against its file and kept: the requests log totals and medians, the funnel totals and four-week rates, the ticket details (48302, 48412, 48467), the review quotes (8, 14, 16), the interview ratios and patterns table, the competitor table, the glossary's booking and private departure entries, the strategy's "will not do", season and money lines, the README's roster and due dates, and Sam Rivera's answer dated 2026-12-08.

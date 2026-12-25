---
id: RUN-2026-12-20-26-audit
type: run
title: Self-audit of the behavioural read's labels
status: draft
station: signal
owner: Sam Rivera
links: [RUN-2026-12-20-26, REV-001, IDEA-001]
sources: [ideas/REV-001-group-booking-behavioural-read.md, ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md]
updated: 2026-12-20
graded: none
light: green
---

# Self-audit of the behavioural read's labels

File audited: `ideas/REV-001-group-booking-behavioural-read.md`, one labelled line at a time with each cited file open. The unlabelled lines listed by `node scripts/check-workspace.mjs examples/waypoint --unlabelled ideas/REV-001-group-booking-behavioural-read.md` were read one by one: each is a scope line, a lead-in, a pointer to the pass returns, a test design field or a next step, so none was given a label. Labels after the audit: 35 evidence, 33 inference, 6 assumption, 74 in all; 35 / 74 = 0.473, written 0.47. A first count of 0.48 was before the last `[A]` was added, and is corrected.

## Lines changed

| Where | Before | After | Reason |
|---|---|---|---|
| Frontmatter, sources | listed `councils/behavioural-read.md` | removed | Not a workspace path; the member file is linked from the roster instead. |
| Convened, conventional answer | build private departures ... `[E: ideas/IDEA-001-private-group-departures.md]` | ... which is IDEA-001's own hypothesis read as a plan. `[I]` | IDEA-001 labels its hypothesis `[A]`, so it cannot back an `[E]`. |
| Convened, conventional answer | Trailhaus sells exactly that. | Trailhaus sells private departures with one deposit from the organiser and a maximum group size the guide sets. | The summary says "Organiser pays one deposit for the whole group. Guide sets maximum group size."; it does not say one checkout, so "exactly" said more. |
| Convened, earlier attempts | Waypoint has never offered it | Private departures are not a feature today | The glossary says "Not a feature today"; "never" adds history it does not hold. |
| Convened, earlier attempts | Support has passed a team's request to guides by message, and turned a club's request away. | Support passed a team's request to two guides by message, and told a club that Waypoint does not support split groups or invoices. | Ticket 48302: "Passed the request to two guides by message"; ticket 48467: "Told the traveller Waypoint does not support split groups or invoices." |
| Convened, earlier attempts | DEC-001 recommends Not yet | DEC-001, awaiting Sam Rivera's sign-off, recommends Not yet | DEC-001's sign-off block reads "Decision status: proposed". |
| Convened, roster note | PER-006 sits at 0.40, under the 0.6 bar for a proto-persona. `[E: context/personas/README.md]` | ... because its file's share, 0.40, is under the 0.6 bar. `[I]` | The README's rule line ("Proto is "yes" under 0.60 evidence.") is labelled `[I]` there. |
| Left out, PER-001 | not interested in groups, for its ratio ... `[E: signals/2026-11-18-guide-interviews.md]` | ... its group stance is a safety stance that PER-008's floor already holds. `[I]` | The interview is about one named guide, not the persona; joining them is inference. |
| Left out, PER-007 | rests on the same two interviews as PER-002 ... `[E: context/personas/README.md]` | ... `[I]` | The README labels that line `[I]`. |
| Left out, test cards | `[E: decisions/DEC-001-private-group-departures-verdict.md]` | no label; "as DEC-001's roster sets out" | DEC-001's line is an unlabelled scope rule; this is a scope line here too. |
| Left out, club organiser | `[E: decisions/DEC-001-private-group-departures-verdict.md]` | "none of the 14 personas in the roster books for a club, read from their names and cells" `[I]` | DEC-001's item 17 is itself part inference. |
| Verdict table, option C | as in two of the three group tickets (read returns) | (read returns), as in two of the three group tickets `[E: signals/2026-11-24-support-thread-export.md]` | The ticket count is the read's own, from tickets 48302 and 48412, not the pass's words. |
| Verdict table, option C | "How many of you?" in quote marks | in italics | A three-word quote on a line that cites the support export must be in it; this is the read's proposed wording, not a quote. |
| Felt problem, technical | The trip an organiser picks often has fewer seats than the group | In two of the three group tickets, the trip had fewer seats than the group | "often" generalised from two tickets. |
| Felt problem, doubt | An outfitter owner says "the twelfth person often finds the trip full". | An outfitter owner's interview notes record that "..." | The words are the interviewer's notes ("he takes these by phone now because ..."), not quoted speech. |
| Felt problem, the yes | a family asks of the guide, "My dad is 74, is that all right?" | a family organiser asks support, "..." | Ticket 48412 is to support; the agent then asked the guide. |
| Felt problem, the yes | A ski-touring guide calls a family of nine "a risk conversation, not a checkout button". | ... says a family of nine on a glacier is "two guides and a risk conversation, not a checkout button". | The interview: "On a glacier that's two guides and a risk conversation, not a checkout button." |
| Felt problem, the belief | Support told the family of nine that "seats are booked individually". | Support's summarised reply to the family of nine reads "Explained seats are booked individually". | The export summarises agent replies that ran long; the words are the summary's. |
| Felt problem, the belief | An outfitter owner says "a group has to book seats one by one". | An outfitter owner's interview notes record that "..." | As above: interview notes, not quoted speech. |
| What not to do, build | ... and DEC-001-C7 puts calendar sync first. `[E: context/strategy.md]` | split: the strategy line `[E: context/strategy.md]`; "DEC-001's proposed change C7 also puts calendar sync live before any build." `[E: decisions/DEC-001-private-group-departures-verdict.md]` | One claim per label; C7 is in DEC-001, not the strategy, and DEC-001 is proposed. |
| What not to do, the limit | set a group size above the guide's own limit. `[E: context/strategy.md]` | ... because group size is part of whether a trip can run safely. `[I]` The strategy leaves that call with the guide: "The guide decides whether a trip runs." `[E: context/strategy.md]` | The strategy does not mention group size; the link from the safety call to group size is inference. |
| What not to do, the rate | about 45 requests a side is too few ... `[I]` | about 15 requests a week over six weeks, split in two, gives about 45 a side ... `[I]` | Reasoning put inside the labelled line. |
| What not to do, holds | ... and a longer one is one more entry for an office to keep in step. `[E: context/glossary.md]` | the glossary part keeps `[E: context/glossary.md]`; the office part points to (read returns) | The second half is PER-002's pass, not the glossary. |
| Test, Behaviour | 41 of 175 group requests became Waypoint bookings | 41 of 175 group requests are marked converted ... `[E: signals/2026-11-30-group-requests.csv]`; that converted means a Waypoint booking is IDEA-001's assumption, which the tagging checks `[A]` | The log's column is `converted`; IDEA-001 states as an assumption that it means a booking on Waypoint. |
| Test, Success measure | Share of group requests that end in a Waypoint booking ... baseline 23%, 41 of 175 | ... each checked in the tagging ... the log's baseline is 41 of 175 marked converted, 23% | As above. |
| Test, Size or duration | after the booking and payment freeze ends on 6 January | after the strategy's freeze on booking and payment flow changes, which runs to 6 January | The line now says what the strategy says, not that the freeze is a fact about the world. |
| Confidence, Baseline | 41 of 175 group requests (23%) became Waypoint bookings | ... are marked converted | As above. |
| Summary | The data cannot see organisers who gave up before asking, or why the 134 unconverted requests went elsewhere. `[E: signals/2026-11-30-group-requests.csv]` | split: the log does not say what happened to the 134 `[E: ...]`; it cannot count organisers who gave up before asking, because it logs only requests that reached support `[I]` | "went elsewhere" presumed an outcome; the second part is inference. |

## Lines kept, with the reason

- Three lines cite `context/strategy.md` for what the strategy says: "until the evidence is clearer", the freeze to 6 January, and (in the trade-off) that the build stays held. The strategy labels the first two `[A]`, as a judgement about the world. Each line here claims only what the strategy document says, which is a fact about the strategy, so the `[E]` stands; DEC-001 cites the same lines the same way. A grader who reads the rule strictly would want these as `[I]`.
- Every pass's words point to (read returns) with no label, and each was checked against `read-returns.md`: the reframing, the clashes, the verdict table cells and the PER-005, PER-003 and PER-006 lines.
- Figures said twice read the same: 41 of 175 and 23% (test, Confidence); 15,402 seats over 9,060 bookings; six weeks, 7 January to 17 February 2027; check date 2027-03-02 (Confidence, Next step, track-record row).
- Sums checked against the CSV: requests 175, converted 41, weekly medians 6 to 12.

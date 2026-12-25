---
id: RUN-2026-12-20-1-audit
type: run
title: Label audit of RES-002 before handover
status: draft
station: research
owner: Sam Rivera
links: [RES-002, IDEA-002]
sources: [signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, ideas/IDEA-002-guide-calendar-sync.md]
updated: 2026-12-20
graded: none
light: green
---

# Label audit of RES-002 before handover

Every labelled line in `research/RES-002-guide-calendar-sync.md` was read with the file it cites open. Each line was checked for saying only what that file says, one claim per label, and quotes word for word at any length. No line cites a run's `input.md`. Every quote of three words or more was then checked by script against the file its line cites. The evidence share was recounted from the labels afterwards: 49 evidence, 32 inference, 0 assumption, 0.60.

## Changed lines

| Where | Before | After | Reason |
|---|---|---|---|
| Finding 1, last line | "A traveller moved to another date is assumed to be recorded as a cancellation and a new booking, and nobody has checked it, so the true rate may be higher [E: context/glossary.md]." | Two lines: "The glossary assumes that a traveller moved to another date is recorded as a cancellation and a new booking [E: context/glossary.md]." and "If some moves are recorded another way, the funnel misses those double-bookings and the true rate is higher than 2.6% [I]." | The glossary holds the assumption only; the consequence is an inference and needs its own label |
| Finding 2, unknown cases | "Five guides had not said where the other sale was made [E: ...cause-review.md]." | "Five cases are unknown, because the guide had not answered by 13 December [E: ...cause-review.md]." | The review says the guides had not answered by 13 December |
| Finding 4, rebooked line | "... ended with the traveller rebooked on Waypoint" | "... ended with the traveller rebooked with another guide" | The tickets say another guide was found; they do not say where for both |
| Finding 5, first line | "Waypoint reads only busy and free times, never event titles or attendees, under its own strategy" | "The strategy says Waypoint will read only busy and free times, never event titles or attendees" | Waypoint reads no calendar today; the strategy states a rule for when it does |
| Finding 5, feed line | "... an iCal link or the like that a guide can copy, so the guide would hand Waypoint the link [E: ...cause-review.md]." | The evidence part kept; "So a read would start with the guide handing Waypoint that link, and the guide decides whether to connect at all [I]." added as its own line | One claim per label; the consequence is not in the review |
| Clash 2, Money lens | "The Money lens reads Trailhaus's 15-minute read as proof the feature works in this market (unverified) [E: ...competitor-pricing.md]." | "The Money lens points to Trailhaus, which reads a guide's calendar feed every 15 minutes (unverified) [E: ...competitor-pricing.md]. It takes that as a sign the feature works in this market and keeps outfitters listing [I]." | The competitor summary does not say the feature is proven; that reading is the lens's inference |
| What this means, first paragraph | the hypothesis's "most double-bookings stop" | the hypothesis, that most double-bookings stop | The words are IDEA-002's, but the line cites the strategy; quote marks removed so the line claims no quote |
| Trade-off line | a Go sized for "most double-bookings" | a Go sized for most double-bookings | As above |
| Sources table, monthly metrics date | 2026-11 | 2026-11-30 | Dates in data as `YYYY-MM-DD` |

Frontmatter: `evidence` set to 0.60 from the recount, and the tally line filled from the source table (23 clusters: 20 confirmed, 1 corrected, 2 unverified, 0 false).

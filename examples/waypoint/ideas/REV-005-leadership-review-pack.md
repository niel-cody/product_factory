---
id: REV-005
type: review
title: Leadership review pack, 8 April 2027
status: draft
station: verdict
owner: Sam Rivera
links: [IDEA-001, IDEA-002, PRD-002, DEC-001, DEC-002, DEC-033, DEC-058, DEC-062]
sources: [signals/2026-11-18-guide-interviews.md, signals/2026-11-30-booking-funnel.csv, signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-03-04-engineering-estimate.md, signals/2027-03-18-engineering-price-for-the-new-rules.md, context/strategy.md, prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-058-release-1-is-solo-guides-only.md]
evidence: 0.63
updated: 2027-04-06
graded: pass
light: green
---

# Leadership review pack, 8 April 2027

**For:** leadership review, 8 April 2027. **In the room:** chief executive, finance lead, engineering lead [E: Sam Rivera, 2027-04-06]. **From:** Sam Rivera

| # | We need you to decide | We recommend | By |
|---|---|---|---|
| 1 | Do we hold outfitter calendars until the solo pilot is read, or start when release 1 is built? | Hold, and ask the adviser now | 7 May 2027 |
| 2 | Do we keep 30 June as the date for double-bookings below 0.5%? | Keep the goal, move the date | 12 May 2027 |

**Why this order:** release 1's build ends on 7 May [E: signals/2027-03-18-engineering-price-for-the-new-rules.md], and starting late could miss October, the busiest month for one outfitter we interviewed [E: signals/2026-11-18-guide-interviews.md].

**Not in this pack**

- Private group departures (IDEA-001): the verdict of 8 December 2026 is Not yet, confidence low (0.35), and the three results it asked for by 2 March are not on file. Comes in when Sam Rivera has them.
- Whether support tests a firmer reply to group requests (DEC-033): Sam Rivera's alone, and overdue since 2 March.
- How far open departure days may fall in the pilot: Sam Rivera settles it alone, by 30 April.
- Whether sync goes on after the pilot: nothing to read until late June.

## 1. Do we hold outfitter calendars until the solo pilot is read, or start when release 1 is built?

**We recommend** holding until 30 June, and asking the data protection adviser now. Confidence: low to medium (0.4), no higher than DEC-058. A pilot that halves double-bookings would raise it.

**The evidence**

- 17 of the last 100 double-bookings began in an outfitter's booking system. Nine were seat counts, which this read cannot catch. [E: signals/2027-02-22-second-cause-review.md] Fair.
- The work is seven to nine weeks, and the engineering lead would not start before release 1 is in use. [E: signals/2027-03-04-engineering-estimate.md] Fair.
- The adviser has not advised on outfitter accounts. [E: signals/2027-02-25-data-protection-adviser-note.md] Fair.

**What it costs, and what we stop.** The day after a yes, Sam Rivera writes to the adviser. From 7 May the engineer stays on release 1: fixes and the pilot's counts. [E: Sam Rivera, 2027-04-06] No outfitter build before July. The adviser's fee is not known; Sam Rivera can ask.

**The strongest case against.** One office had five double-bookings in October, its busiest month, and has considered leaving us for the next one. [E: signals/2026-11-18-guide-interviews.md] Nine weeks from 1 July ends on 2 September. [I] That leaves little time to try it before then. Starting on 10 May would finish by 12 July. [I]

**If nobody decides.** The engineer takes the next job in the queue on 7 May, and outfitters wait with no date. [I]

**Who decides, and by when.** The chief executive, with the engineering lead, by 7 May 2027. **Check date:** 30 June 2027, the pilot's double-booking rate.

## 2. Do we keep 30 June as the date for double-bookings below 0.5%?

**We recommend** keeping the goal and setting its new date when the pilot is read. For June, judge us on the pilot guides: 1.75 per 100 or lower. Confidence: low to medium (0.4), no higher than PRD-002's own in that figure. Five of five guides connecting would have raised it; four did.

**The evidence**

- Double-bookings were 2.8% of bookings in the four weeks to 29 November. [E: signals/2026-11-30-booking-funnel.csv] Strong.
- Among pilot guides, 14 of 1,240 bookings were double-booked from places no calendar read can see. [E: signals/2027-02-26-pilot-guides-booking-data.csv] That is 1.1 per 100, over twice the goal, even if the read is perfect. [I] Strong.
- At the old rate, six weeks bring about 21 double-bookings in the pilot, so a few cases can move the result. [I] Weak.
- The verdict was "Go, confidence medium (0.55)", 20 December 2026. [E: decisions/DEC-002-guide-calendar-sync-verdict.md] Fair.

**What it costs, and what we stop.** The goal is late. The day after a yes, Sam Rivera amends the strategy. We stop reporting against 0.5% until the pilot is read.

**The strongest case against.** Thirty of the last 100 double-bookings began where there is no feed: phone, website, email and rotas. [E: signals/2027-02-22-second-cause-review.md] Move the date and everyone forgets them. [I]

**If nobody decides.** On 30 June the goal is missed even if the pilot works, and the bet looks like a failure. [I]

**Who decides, and by when.** The chief executive, by 12 May 2027, before the pilot starts. **Check date:** 30 June 2027, both figures.

## Change log

- 2027-04-06: written in RUN-2027-04-06-2, then changed once after its grade: decision 2 down to 0.4, what starts after a yes, and two sources on the front page.

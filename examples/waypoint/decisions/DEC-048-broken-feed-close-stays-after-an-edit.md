---
id: DEC-048
type: decision
title: A broken feed's close stays after an edit until a read works
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-004, DEC-018, DEC-023]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-011-broken-company-feed-notice.md]
evidence: 0.50
updated: 2026-12-22
graded: pass
light: amber
---

# A broken feed's close stays after an edit until a read works

## Decision

When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works. Rule 6's guard holds against an edit too: D20 judges overlap again at once on an edit, and a busy time from a broken feed keeps its close until a read that works shows where it now stands.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R10 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G57, states and timing. Carried in PRD-001 D50 and rule 2's third sentence. It narrows DEC-023, whose lift at an edit it holds back for a broken feed.

Status: held · confidence medium (0.5) · check date 2027-03-05, then 2027-06-30

## Context

- Rule 2's third sentence has an edit judged again "at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps" [E: prds/PRD-001-guide-calendar-sync.md]
- Rule 6 reads: "While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again." [E: prds/PRD-001-guide-calendar-sync.md]
- MOD-001's walk of INV-3, row 15, found the two rules disagree for an edit made while the feed is broken: lifted at once, 1 seat can sell on a time the broken feed may now hold busy. [E: models/MOD-001-departure-availability.md]
- DEC-002-C8 reads, word for word: "Get an engineering estimate of building and running the read: refresh interval, broken feeds and support load" [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- D3 (DEC-004) and D16 (DEC-018) lean to a wrong close over a wrong open; they give the lean, and this decision does not rest on either. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Lift at once, as rule 2 and D20 read | Rule 6's guard: the departure sells on a time the broken feed may now hold busy [I] |
| B | Stay closed until a read works, as rule 6 reads | Sales on a departure edited clear of every held busy time, until the feed is read again [I] |
| C | Lift at once and tell the guide the feed is broken | New words on a screen, and the same open as A [I] |

## The choice

Option B, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "B: stay closed until a read works, as rule 6". And, for grill session 5: "When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works. A wrong close costs less than a wrong open, and a guide already sees the broken-feed notice and can fix the feed. Rule 2 gains this line." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G57, rule 2's third sentence ended: "to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20)." [E: factory/runs/RUN-2026-12-22-9/drafts.md] |
| Trade-off | A departure edited clear of every held busy time stays closed while its feed is broken, and sells nothing until a read works. [I] |
| Confidence | Medium (0.5), no higher than DEC-023 (0.5), whose lift at an edit it narrows; DEC-004 (0.5) and DEC-018 (0.4) give the lean only, as the Context says. The engineering estimate (Q3) would lower it if broken feeds stay unread for days, or raise it no higher than DEC-023 allows. [I] |
| Check date | 2027-03-05: the engineering estimate (PRD-001 Q3), read for how soon a broken feed is reported to the guide, the least this trade lasts; then 2027-06-30: feed status by guide for each pilot feed, read at the week-six read for how long each stayed unreadable after the guide was told, as DEC-011 reads company feeds, which is how long the trade lasted. The guide mends their own feed; an outfitter's company feed is mended by the office alone (who may change it, row 6; D10). No booking record shows a departure that took no booking. |

## Change log

- 2026-12-22: `sources` lists DEC-011, which the Check date cites (finding 5); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.
- 2026-12-22: Check date: Q3 for how soon the guide is told, the least the trade lasts, then feed status by guide at 2027-06-30 for how long pilot feeds stayed broken, as DEC-011 reads, from RUN-2026-12-22-10, finding 3; round 2 of RUN-2026-12-22-9, on Sam Rivera's yes.
- 2026-12-22: applied in RUN-2026-12-22-9 on Sam Rivera's yes, with the full stop in The choice on Sam Rivera's change to S5-1, applied in Sam Rivera's words; "To be carried in" now reads "Carried in".
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G57, as a root decision of PRD-001 (D50), from MOD-001 R10 and Sam Rivera's answer in RUN-2026-12-22-8.

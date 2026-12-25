---
id: RUN-2026-12-22-30-drafts-2
type: run
title: PRD-001 grill session 10 drafts, round 2, S10-16 to S10-18
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-30-round-2, RUN-2026-12-22-30-drafts, PRD-001, PRD-001-grill, RISK-001, DEC-040, RUN-2026-12-22-30-review-1]
sources: [factory/runs/RUN-2026-12-22-30/sam-round-2.md, factory/runs/RUN-2026-12-22-30/drafts.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-040-award-scope-and-expiry.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 10 drafts, round 2, S10-16 to S10-18

Round 2 holds the lines Sam Rivera's adapted answer to G76 needs that Sam Rivera has not seen, from `factory/runs/RUN-2026-12-22-30/sam-review-1.md`: the check reads the award of a named guide who has not left the account. Round 1's yes items and Sam Rivera's changes to S10-2, S10-3 and S10-6 are applied; these lines are not.

Edits, counted with `grep -c '^Before:$'` on this file: 14, in 4 files, no new file. Each before was matched once in the real file after round 1's apply, on 2026-12-22, and the set was applied in order to a copy. Nothing here is applied to the real files.

| File | Items | Edits |
|---|---|---|
| `prds/PRD-001-guide-calendar-sync.md` | S10-16 | 5 |
| `prds/RISK-001-guide-calendar-sync.md` | S10-16 | 1 |
| `decisions/DEC-040-award-scope-and-expiry.md` | S10-17 | 4 |
| `prds/PRD-001-grill.md` | S10-18 | 4 |

## The items

#### S10-16. Amber: PRD-001 and RISK-001: the lines G76's adapted answer needs

From: G76, adapted, in `factory/runs/RUN-2026-12-22-30/sam-review-1.md`.

Your change to S10-2 put "who has not left the account" in rule 15's edit check. These lines still read the check against any named guide: the tester line, D40's heading and Turned down, and R27's control. Each now says what your answer says, in its words, and D40's Who and when records the adaptation. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 15, tester lines (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
a tester who moves a departure that names a guide so that it ends after that guide's award expires finds the departure unchanged (PRD-001 D40; open: Q11);
```

After:

```text
a tester who moves a departure that names a guide who has not left the account so that it ends after that guide's award expires finds the departure unchanged (PRD-001 D40; open: Q11); a tester who moves a departure rule 11 closed, which still names the guide who left, past that guide's award expiry finds the edit saved (PRD-001 D40);
```

Amber, decisions, D40 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
again when it edits the departure's date, start time or length, which is refused
```

After:

```text
again when it edits the departure's date, start time or length while that guide has not left the account, which is refused
```

Amber, decisions, D40 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G40, safety, rule 15 and Q11, in Sam Rivera's own words. Whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, is deferred into Q11 and comes back to Sam Rivera with its answer, by 2027-02-26. Q11 also asks what the yearly check does on lapsed insurance. It replaces session 2's assumption that a lapse after naming is left to the yearly check. Widened in grill session 10, G76, safety, rules 2 and 15, D20 and D41, from the second source check of STORY-022 in RUN-2026-12-22-22: an edit after naming could carry a departure past the named guide's expiry, the case this Why names.
```

After:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 4, G40, safety, rule 15 and Q11, in Sam Rivera's own words. Whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, is deferred into Q11 and comes back to Sam Rivera with its answer, by 2027-02-26. Q11 also asks what the yearly check does on lapsed insurance. It replaces session 2's assumption that a lapse after naming is left to the yearly check. Widened in grill session 10, G76, safety, rules 2 and 15, D20 and D41, from the second source check of STORY-022 in RUN-2026-12-22-22: an edit after naming could carry a departure past the named guide's expiry, the case this Why names. Sam Rivera adapted A: the check reads the award of a named guide who has not left the account, as a departure rule 11 closed still names the guide who left (D12), whose award does not hold an edit, and the guide named in the leaver's place is checked at that naming, against the departure as it then stands.
```

Amber, decisions, D40 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
), and expiry judged at naming only (the case D40's Why names).
```

After:

```text
), expiry judged at naming only (the case D40's Why names), and G76's A as drafted, which also read the award of a guide who has left (it would hold the office's edit on a departure rule 11 closed against a guide who will not lead it).
```

R27, control (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
and an edit that would carry a named departure past it, if the sign-up records hold expiry
```

After:

```text
and an edit that would carry a departure past the award expiry of a named guide who has not left the account, if the sign-up records hold expiry
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 15's tester lines and Decision D40, after Sam Rivera's adapted answer to G76: the edit check reads a named guide who has not left the account, D40's heading and Turned down say so, a tester line covers a departure rule 11 closed, and D40's Who and when records the adaptation; RISK-001's R27 control follows; the evidence share is recounted: 124 cited, 116 inferred and 11 assumed, 0.49, as it was. Grill session 10, G76. Drafted in round 2 of RUN-2026-12-22-30, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S10-17. DEC-040: G76's adapted answer in Options and The choice

From: G76, adapted, in `factory/runs/RUN-2026-12-22-30/sam-review-1.md`.

The Options table holds G76's A as offered, so The choice now names A, adapted, as its own row, in your answer's words, and a change log line records it. DEC-040 stays graded none until its re-grade.

Options, a new row after G76 C (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
| G76 C | For G76, judge expiry at naming only, as D40 reads now: an edit after naming is not judged again for expiry, and rule 15 says so. | An edit after naming can carry a departure past the guide's expiry, the case D40's Why names, and the office must catch it itself. [I] |
```

After:

```text
| G76 C | For G76, judge expiry at naming only, as D40 reads now: an edit after naming is not judged again for expiry, and rule 15 says so. | An edit after naming can carry a departure past the guide's expiry, the case D40's Why names, and the office must catch it itself. [I] |
| G76 A, adapted | For G76, A, with the check reading the award of a named guide who has not left the account: a departure rule 11 closed still names the guide who left (D12), whose award does not hold an edit, and the guide named in the leaver's place is checked at that naming, against the departure as it then stands | Nothing more than A gives up: the leaver's award holds no edit, as the leaver will not lead the departure [I] |
```

The choice (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
At G76, option G76 A in the table above, an edit past the named guide's expiry is refused.
```

After:

```text
At G76, option G76 A, adapted, in the table above: an edit past the award expiry of a named guide who has not left the account is refused.
```

Frontmatter, `evidence` (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
evidence: 0.41
```

After:

```text
evidence: 0.39
```

Change log, new top line (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Options and The choice: G76's answer, A adapted, has its own row, and The choice names it, in Sam Rivera's words from `factory/runs/RUN-2026-12-22-30/sam-review-1.md`; round 2 of RUN-2026-12-22-30, on Sam Rivera's yes. Graded none until its re-grade.

```

#### S10-18. The grill record: G76 adapted, and round 2 named

From: G76, adapted, in `factory/runs/RUN-2026-12-22-30/sam-review-1.md`.

Session 10's row for G76 reads "taken"; your answer is A with one change, so the row reads A, adapted, with outcome "adapted". The header names round 2's files, and Changes made gains a line for S10-16.

Session 10, G76 row (`prds/PRD-001-grill.md`):

Before:

```text
| G76 | Safety · rules 2 and 15, D20, D40, D41 · STORY-022 | After the office names a guide, it can still edit the departure's date, start time or length (D20), and only an activity edit is refused (D41). If an edit carries the departure past the named guide's award expiry, what happens? | Rule 15's expiry check runs again on a date, start time or length edit, and refuses one past the expiry | A | taken | PRD-001 D40 (DEC-040 amended) |
```

After:

```text
| G76 | Safety · rules 2 and 15, D20, D40, D41 · STORY-022 | After the office names a guide, it can still edit the departure's date, start time or length (D20), and only an activity edit is refused (D41). If an edit carries the departure past the named guide's award expiry, what happens? | Rule 15's expiry check runs again on a date, start time or length edit, and refuses one past the expiry | A, adapted: the check reads a named guide who has not left the account | adapted | PRD-001 D40 (DEC-040 amended) |
```

Session 10, header (`prds/PRD-001-grill.md`):

Before:

```text
and answered in `factory/runs/RUN-2026-12-22-30/sam-review-1.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-30/drafts.md`.
```

After:

```text
and answered in `factory/runs/RUN-2026-12-22-30/sam-review-1.md`; the lines G76's adapted answer needs were put in `factory/runs/RUN-2026-12-22-30/sam-round-2.md` and answered in `factory/runs/RUN-2026-12-22-30/sam-review-2.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-30/drafts.md` and `factory/runs/RUN-2026-12-22-30/drafts-2.md`.
```

Session 10, Changes made, a line before S10-14 (`prds/PRD-001-grill.md`):

Before:

```text
- [x] S10-14 of `factory/runs/RUN-2026-12-22-30/drafts.md`
```

After:

```text
- [x] G76, round 2: S10-16 of `factory/runs/RUN-2026-12-22-30/drafts-2.md`: rule 15's tester lines, D40 and the change log, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S10-14 of `factory/runs/RUN-2026-12-22-30/drafts.md`
```

Frontmatter, `sources` (`prds/PRD-001-grill.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md, factory/runs/RUN-2026-12-22-30/sam-review-2.md]
```

## Not drafted here

- S10-4's track-record row, which you said yes to, reads "an edit ... that would carry it past that expiry is refused" and is left as called.
- S10-15, your confirmation of session 10, waits for round 2's apply.
- The story pointers in DEC-051, DEC-055 and DEC-056 wait for the stories.

## Checks on the copy

Run on 2026-12-22 on a copy of the real tree after round 1's apply, with round 2 applied in order and a stand-in for `sam-review-2.md`. [I]

- `node scripts/check-workspace.mjs`: 14 problems, as on the real tree after round 1: the grade gates of DEC-006, DEC-028, DEC-040, DEC-055 and DEC-057, each seen from both ends, and the four story pointers that wait for the stories. Nothing new. [I]
- `--hedges`, `--movers` and `--stale` on the changed files and round 2's files: nothing. [I]
- PRD-001's evidence share stays 0.49 (124 cited, 116 inferred, 11 assumed), so its frontmatter line does not change and only the change log line records the recount. DEC-040's falls from 0.41 to 0.39 (7 cited, 11 inferred), as the new row is labelled inferred. [I]


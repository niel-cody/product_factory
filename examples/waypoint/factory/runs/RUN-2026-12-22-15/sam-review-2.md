---
id: RUN-2026-12-22-15-review-2
type: run
title: Sam Rivera's answers on S7-10 and S7-11, and session 7 confirmed
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-15-round-2, RUN-2026-12-22-15-drafts-2, RUN-2026-12-22-15-review, PRD-001, PRD-001-grill, MOD-001]
sources: [factory/runs/RUN-2026-12-22-15/sam-round-2.md, factory/runs/RUN-2026-12-22-15/drafts-2.md, factory/runs/RUN-2026-12-22-15/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-3/sam-round-1.md, prds/PRD-001-grill.md, prds/PRD-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-056-a-switch-to-close-starts-a-closure.md, record/track-record.md, prds/RISK-001-guide-calendar-sync.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on S7-10 and S7-11, and session 7 confirmed

S7-1 to S7-8 are applied as I answered them. S7-10: change, below. S7-11: no. Session 7 needs one line changed, below. Once those go in as written here and S7-11 does not, my confirmation, S7-12, goes in as given in part 3.

## Part 1: S7-1 to S7-8 as applied

- **Byte for byte.** I applied S7-1 to S7-8 and my changes from `sam-review.md` to a copy of the tree as it stood before. The 8 files they touch now match that copy byte for byte: PRD-001, the grill record, DEC-055, DEC-056, the track record, MOD-001, RISK-001 and STORY-019.
- **My words.** DEC-055 lists `sam-review.md` in `sources`, names E20, and its change log line reads as I wrote it. DEC-056 has its full stops. The transcript gives my G66 answer as "A", word for word.
- **Track record.** DEC-055's and DEC-056's rows are the last two rows, after DEC-030's.
- **Shares.** PRD-001 0.49, DEC-055 0.50, DEC-056 0.50, MOD-001 0.77. Each matches its file and its change log.
- **Workspace check.** The real tree raises 11 problems: the 9 known grade gates, plus PRD-001 citing DEC-055 and DEC-056 at draft until their grade.

## Part 2: S7-10 and S7-11

| Item | Answer |
|---|---|
| S7-10 | Change, below. The line is true, so I accept the clause. But at the end of the list it reads as if it belongs to RISK-001. It belongs next to "as grill sessions 5 and 6 left it". MOD-001 also needs a change log line, as every other edit to it has. |
| S7-11 | No. Session 2's header is the record of what session 2 started from, and grill-me's rule for the record is never to rewrite an earlier session. RUN-2026-12-22-3's round 1 left this line for that reason: "it is the header of an earlier session, which grill-me never rewrites." I agreed then, and nothing has changed. [E: factory/runs/RUN-2026-12-22-3/sam-round-1.md] Changing a word so a check stops reading it would be the wrong fix. |

### S7-10: MOD-001's Baseline

Edit 1 (`models/MOD-001-departure-availability.md`). In the Baseline cell of the real file, this text, matched once:

```text
as grill sessions 5 and 6 left it, with its grill record (sessions 1 to 6)
```

becomes:

```text
as grill sessions 5 and 6 left it, before grill session 7 added D57 and D58, which the model station's next walk models, with its grill record (sessions 1 to 6)
```

Edit 2 (`models/MOD-001-departure-availability.md`). A new last line in the change log, after this text, matched once:

```text
the walks, the Result line and INV-10's identity are left to the model station's next walk; on Sam Rivera's yes. Evidence still 0.77.
```

add this line below it:

```text
- 2026-12-22 · Output contract, Baseline: it says the walk read PRD-001 as grill sessions 5 and 6 left it, before grill session 7 added D57 and D58, which the model station's next walk models; S7-10 of RUN-2026-12-22-15, on Sam Rivera's change to S7-10, applied in Sam Rivera's words. Evidence still 0.77.
```

On a copy, `--stale` no longer lists the Baseline, and the share stays at 0.77, as the edit moves no label.

### S7-11, and what the check should do instead

The line stays as it is. Every session header names PRD-001 as "updated" on its own day, so `--stale` will list session 7's header too as soon as PRD-001 changes again. The fix belongs in the check: it should not read an earlier session of a grill record, which grill-me never rewrites. That goes to the factory, not to this record. Until then, `--stale` keeps listing session 2's header, and that is expected.

## Part 3: session 7, and my confirmation

I read session 7 of `prds/PRD-001-grill.md` top to bottom on the real file. Every line is true to the files but one. The second paragraph still says G66 "is put" to me, as it was while G66 was open, and does not say where I answered it.

Edit 3 (`prds/PRD-001-grill.md`, session 7). In the real file, this text, matched once:

```text
G66 is put to Sam Rivera in `factory/runs/RUN-2026-12-22-15/sam-round-1.md`.
```

becomes:

```text
G66 was put to Sam Rivera in `factory/runs/RUN-2026-12-22-15/sam-round-1.md` and answered in `factory/runs/RUN-2026-12-22-15/sam-review.md`, part 1.
```

"Its rows" in "Not settled here" are INV-10's rows in MOD-001's invariant checks. They still read "breaks", so that line is true. R15's and R16's rows are settled, as S7-3 left them.

**S7-12.** My confirmation goes in once edits 1, 2 and 3 are applied as written here, and S7-11 is not. If any other line of session 7 changes first, it comes back to me.

Session 7, Confirmation (`prds/PRD-001-grill.md`). In the real file, this text, matched once:

```text
Not yet given. Sam Rivera confirms session 7 after G66 is answered and the changes are applied, having read it top to bottom on the real file.
```

becomes:

```text
Sam Rivera, 2026-12-22, having read session 7 top to bottom on the real file, after round 2 of RUN-2026-12-22-15 and the changes in `factory/runs/RUN-2026-12-22-15/sam-review-2.md`: "I've read session 7 as it now stands, my changes included. G64 and G65 are recorded with my answers from RUN-2026-12-22-13, A and A, and G66 with my answer, A. D57 and D58 carry them in PRD-001 in the words I said yes to, and DEC-055 and DEC-056 hold them at draft until their grade. MOD-001's walk of INV-10 and STORY-019's re-cut stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
```

## Checks

- Each before above matches once in its real file. S7-10's and S7-11's drafted befores each match once too. Edit 1 quotes less of the Baseline than S7-10 did, so that `--stale` does not list my own file; the result is the same cell, with the clause where I want it.
- With edits 1 to 3 and S7-12 applied on a copy, the workspace check raises the same 11 problems. `--hedges` and `--movers` list nothing on MOD-001 or the grill record, and `--stale` lists only session 2's header, which stays.
